<script setup lang="ts">
import { UCollapse, UCollapseItem } from '@uilo/kit-collapse';
</script>

<template>
  <div class="gallery-demo">
    <UCollapse :default-value="['a']">
      <UCollapseItem name="a" title="Account">Avatar and name</UCollapseItem>
      <UCollapseItem name="b" title="Notifications">Email alerts</UCollapseItem>
    </UCollapse>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  width: calc(180 * var(--uilo-unit));
  padding: var(--uilo-space-3);
  background: var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-lg);
  box-shadow: var(--uilo-shadow-sm);
}

.gallery-demo :deep(.u-collapse-item__header) {
  min-height: var(--uilo-size-28);
  padding: var(--uilo-space-1) var(--uilo-space-2);
  font-size: var(--uilo-font-size-12);
}

.gallery-demo :deep(.u-collapse-item__content) {
  padding: 0 var(--uilo-space-2) var(--uilo-space-2);
  font-size: var(--uilo-font-size-12);
}
</style>
