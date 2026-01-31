<template>
  <div ref="containerRef" class="polaroid-container"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const props = defineProps({
  id: {
    type: String,
    required: true
  },
  /**
   * URL or path to the photo image
   */
  imageUrl: {
    type: String,
    required: true
  },
  /**
   * Optional text to display on the back of the polaroid
   */
  backText: {
    type: String,
    default: 'A cherished memory'
  },
  /**
   * Width of the polaroid in 3D units
   */
  polaroidWidth: {
    type: Number,
    default: 4
  },
  /**
   * Enable/disable auto-rotation
   */
  autoRotate: {
    type: Boolean,
    default: false
  },
  /**
   * Auto-rotation speed
   */
  autoRotateSpeed: {
    type: Number,
    default: 0.5
  },
  /**
   * Enable cache busting (useful in development)
   */
  cacheBusting: {
    type: Boolean,
    default: true
  }
});

const emit = defineEmits(['loaded', 'error']);

const containerRef = ref(null);
let scene, camera, renderer, controls, polaroid;
let animationId;

// Polaroid dimensions (maintaining classic proportions)
const POLAROID_RATIO = 1.0; // Square image area
const BORDER_BOTTOM = 0.8; // Extra space at bottom for that classic look
const THICKNESS = 0.1;

onMounted(() => {
  initScene();
  animate();
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  cleanup();
});

watch(() => props.imageUrl, () => {
  if (polaroid) {
    updateTexture();
  }
});

watch(() => props.autoRotate, (newValue) => {
  if (controls) {
    controls.autoRotate = newValue;
  }
});

watch(() => props.autoRotateSpeed, (newValue) => {
  if (controls) {
    controls.autoRotateSpeed = newValue;
  }
});

function initScene() {
  console.log('Container ref:', containerRef.value);
  if (!containerRef.value) return;

  // Scene setup
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf5f5f5);

  // Camera setup
  const aspect = containerRef.value.clientWidth / containerRef.value.clientHeight;
  camera = new THREE.PerspectiveCamera(50, aspect, 0.1, 1000);
  camera.position.set(0, 0, 8);

  // Renderer setup
  renderer = new THREE.WebGLRenderer({ 
    antialias: true,
    alpha: true 
  });
  renderer.setSize(containerRef.value.clientWidth, containerRef.value.clientHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  containerRef.value.appendChild(renderer.domElement);

  // Controls setup
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.minDistance = 3;
  controls.maxDistance = 15;
  controls.autoRotate = props.autoRotate;
  controls.autoRotateSpeed = props.autoRotateSpeed;
  controls.enablePan = true;
  controls.panSpeed = 0.5;

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
  directionalLight.position.set(5, 5, 5);
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize.width = 2048;
  directionalLight.shadow.mapSize.height = 2048;
  scene.add(directionalLight);

  const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
  fillLight.position.set(-5, 0, -5);
  scene.add(fillLight);

  // Create polaroid
  createPolaroid();
}

function createPolaroid() {
  const group = new THREE.Group();

  const width = props.polaroidWidth;
  const imageHeight = width * POLAROID_RATIO;
  const totalHeight = imageHeight + BORDER_BOTTOM;

  // Front material (white border + photo)
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = 1024;
  frontCanvas.height = 1024 * (totalHeight / width);
  const frontCtx = frontCanvas.getContext('2d');

  // Draw white polaroid background
  frontCtx.fillStyle = '#ffffff';
  frontCtx.fillRect(0, 0, frontCanvas.width, frontCanvas.height);

  // Load and draw image
  const textureLoader = new THREE.TextureLoader();
  
  // Add cache busting if enabled
  const imageUrlWithCache = props.cacheBusting
    ? (props.imageUrl.includes('?') 
        ? `${props.imageUrl}&_t=${Date.now()}`
        : `${props.imageUrl}?_t=${Date.now()}`)
    : props.imageUrl;
  
  textureLoader.load(
    imageUrlWithCache,
    (texture) => {
      // Calculate image area (with padding)
      const padding = 40;
      const imageArea = {
        x: padding,
        y: padding,
        width: frontCanvas.width - padding * 2,
        height: (frontCanvas.width - padding * 2) * POLAROID_RATIO
      };

      // Draw the photo
      const img = texture.image;
      const imgAspect = img.width / img.height;
      const areaAspect = imageArea.width / imageArea.height;

      let drawWidth, drawHeight, drawX, drawY;

      if (imgAspect > areaAspect) {
        // Image is wider
        drawHeight = imageArea.height;
        drawWidth = drawHeight * imgAspect;
        drawX = imageArea.x - (drawWidth - imageArea.width) / 2;
        drawY = imageArea.y;
      } else {
        // Image is taller
        drawWidth = imageArea.width;
        drawHeight = drawWidth / imgAspect;
        drawX = imageArea.x;
        drawY = imageArea.y + (imageArea.height - drawHeight) / 2;
      }

      frontCtx.drawImage(img, drawX, drawY, drawWidth, drawHeight);

      // Update texture
      const frontTexture = new THREE.CanvasTexture(frontCanvas);
      frontTexture.needsUpdate = true;
      
      if (polaroid) {
        polaroid.children[0].material.map = frontTexture;
        polaroid.children[0].material.needsUpdate = true;
      }

      emit('loaded', texture);
    },
    undefined,
    (error) => {
      console.error('Error loading image:', error);
      emit('error', error);
    }
  );

  const frontTexture = new THREE.CanvasTexture(frontCanvas);

  // Back material (white with text)
  const backCanvas = document.createElement('canvas');
  backCanvas.width = 1024;
  backCanvas.height = frontCanvas.height;
  const backCtx = backCanvas.getContext('2d');

  backCtx.fillStyle = '#fefefe';
  backCtx.fillRect(0, 0, backCanvas.width, backCanvas.height);

  // Add subtle texture
  backCtx.fillStyle = '#f8f8f8';
  for (let i = 0; i < 100; i++) {
    backCtx.fillRect(
      Math.random() * backCanvas.width,
      Math.random() * backCanvas.height,
      2,
      2
    );
  }

  // Add text
  backCtx.fillStyle = '#333333';
  backCtx.font = 'italic 48px serif';
  backCtx.textAlign = 'center';
  backCtx.textBaseline = 'middle';
  
  const lines = props.backText.split('\n');
  const lineHeight = 60;
  const startY = backCanvas.height / 2 - ((lines.length - 1) * lineHeight) / 2;
  
  lines.forEach((line, index) => {
    backCtx.fillText(line, backCanvas.width / 2, startY + index * lineHeight);
  });

  const backTexture = new THREE.CanvasTexture(backCanvas);

  // Create materials array for the box
  const materials = [
    new THREE.MeshStandardMaterial({ color: 0xffffff }), // right
    new THREE.MeshStandardMaterial({ color: 0xffffff }), // left
    new THREE.MeshStandardMaterial({ color: 0xffffff }), // top
    new THREE.MeshStandardMaterial({ color: 0xffffff }), // bottom
    new THREE.MeshStandardMaterial({ 
      map: frontTexture,
      roughness: 0.2,
      metalness: 0.1
    }), // front
    new THREE.MeshStandardMaterial({ 
      map: backTexture,
      roughness: 0.3,
      metalness: 0.1
    })  // back
  ];

  // Create polaroid mesh
  const geometry = new THREE.BoxGeometry(width, totalHeight, THICKNESS);
  const mesh = new THREE.Mesh(geometry, materials);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  group.add(mesh);

  // Add subtle edge highlighting
  const edgesGeometry = new THREE.EdgesGeometry(geometry);
  const edgesMaterial = new THREE.LineBasicMaterial({ 
    color: 0xe0e0e0,
    linewidth: 1
  });
  const edges = new THREE.LineSegments(edgesGeometry, edgesMaterial);
  group.add(edges);

  scene.add(group);
  polaroid = group;
}

function updateTexture() {
  if (!polaroid) return;
  
  // Remove old polaroid and create new one
  scene.remove(polaroid);
  createPolaroid();
}

function animate() {
  animationId = requestAnimationFrame(animate);
  
  if (controls) {
    controls.update();
  }

  if (renderer && scene && camera) {
    renderer.render(scene, camera);
  }
}

function handleResize() {
  if (!containerRef.value || !camera || !renderer) return;

  const width = containerRef.value.clientWidth;
  const height = containerRef.value.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
}

function cleanup() {
  window.removeEventListener('resize', handleResize);
  
  if (animationId) {
    cancelAnimationFrame(animationId);
  }

  if (controls) {
    controls.dispose();
  }

  if (renderer) {
    renderer.dispose();
    if (containerRef.value && renderer.domElement) {
      containerRef.value.removeChild(renderer.domElement);
    }
  }

  if (scene) {
    scene.traverse((object) => {
      if (object.geometry) {
        object.geometry.dispose();
      }
      if (object.material) {
        if (Array.isArray(object.material)) {
          object.material.forEach(material => {
            if (material.map) material.map.dispose();
            material.dispose();
          });
        } else {
          if (object.material.map) object.material.map.dispose();
          object.material.dispose();
        }
      }
    });
  }
}
</script>

<style scoped>
.polaroid-container {
  width: 100%;
  height: 100%;
  min-height: 400px;
  position: relative;
  cursor: grab;
  border-radius: 8px;
  overflow: hidden;
}

.polaroid-container:active {
  cursor: grabbing;
}
</style>