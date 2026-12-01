<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { ref } from 'vue';

import { UCollapse, UCollapseItem } from '@uilo/kit-collapse';

const open = ref<string[]>(['profile']);
const current = ref('profile');

const onChange = (value: (string | number)[]): void => {
  current.value = value.length ? String(value[0]) : '无';
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">手风琴</h3>
      <UCollapse accordion :default-value="['one']">
        <UCollapseItem name="one" title="第一步：创建应用">
          填写应用名称与简介，选择可见范围。
        </UCollapseItem>
        <UCollapseItem name="two" title="第二步：配置权限">
          按最小权限原则勾选平台能力。
        </UCollapseItem>
        <UCollapseItem name="three" title="第三步：提交审核">
          审核通常在 1 个工作日内完成。
        </UCollapseItem>
      </UCollapse>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">受控与事件</h3>
      <UCollapse v-model="open" @change="onChange">
        <UCollapseItem name="profile" title="个人资料">
          <template #extra><UBadge variant="success" label="已完善" /></template>
          当前展开：{{ current }}
        </UCollapseItem>
        <UCollapseItem name="billing" title="账单信息"> 当前展开：{{ current }} </UCollapseItem>
      </UCollapse>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">禁用与无边框</h3>
      <UCollapse :bordered="false">
        <UCollapseItem name="available" title="可用面板">
          没有外边框时，面板之间仍保留分隔线。
        </UCollapseItem>
        <UCollapseItem name="locked" title="禁用面板" disabled> 这段内容无法展开。 </UCollapseItem>
      </UCollapse>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
