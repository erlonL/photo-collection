import { ref } from 'vue'

export const featureTourActive = ref(false)

export const startFeatureTour = () => {
  featureTourActive.value = true
}

export const closeFeatureTour = () => {
  featureTourActive.value = false
}
