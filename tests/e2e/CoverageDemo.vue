<script setup lang="ts">
import { ref } from 'vue';

import { UCollapse, UCollapseItem } from '@uilo/kit-collapse';

const showDynamic = ref(true);
</script>

<template>
  <div id="collapse-coverage" class="demo-item">
    <button id="collapse-toggle-items" type="button" @click="showDynamic = !showDynamic">
      切换动态面板
    </button>
    <UCollapse id="collapse-dynamic">
      <UCollapseItem v-if="showDynamic" name="dyn-one" title="动态一">动态内容一</UCollapseItem>
      <UCollapseItem v-if="showDynamic" name="dyn-two" title="动态二">动态内容二</UCollapseItem>
      <UCollapseItem name="dyn-static" title="固定项">固定内容</UCollapseItem>
    </UCollapse>
    <UCollapse id="collapse-keyboard">
      <UCollapseItem name="key-one" title="键盘一">键盘内容一</UCollapseItem>
      <UCollapseItem name="key-two" title="键盘二">键盘内容二</UCollapseItem>
      <UCollapseItem name="key-three" title="键盘三">键盘内容三</UCollapseItem>
    </UCollapse>
  </div>
</template>
