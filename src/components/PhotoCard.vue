<script setup lang="ts">

defineProps<{ imgUrl: string }>()

</script>

<template>
    <div class="rounded overflow-hidden shadow-lg">
        <img :src="imgUrl" alt="Photo" />
    </div>
</template>

<style scoped>
</style>