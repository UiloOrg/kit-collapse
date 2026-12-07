<script lang="ts">
/** 折叠面板项属性。
 * @en Collapse item props. */
export interface Props {
  /** 面板标识，与父级展开集合对应。
   * @en Panel identifier matching the parent open set. */
  name: string | number;
  /** 标题文本。
   * @en Title text. */
  title?: string;
  /**
   * 是否禁用本项。
   * @default false
   * @en Whether this item is disabled.
   */
  disabled?: boolean;
}

/** 折叠面板项插槽。
 * @en Collapse item slots. */
export interface Slots {
  /** 面板内容。
   * @en Panel content. */
  default: () => unknown;
  /** 自定义标题。
   * @en Custom title. */
  title: () => unknown;
  /** 标题右侧的附加内容。
   * @en Extra content on the right side of the title. */
  extra: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { useId } from '@uilo/kit-use-id';
import { computed, inject, onBeforeUnmount, onMounted, ref } from 'vue';

import { COLLAPSE_KEY } from './UCollapse.vue';

const rawProps = withDefaults(defineProps<Props>(), {
  title: '',
  disabled: false,
});
const props = useComponentProps('UCollapseItem', rawProps);
defineSlots<Slots>();

const parent = inject(COLLAPSE_KEY, null);
const localOpen = ref(false);
const baseId = useId('u-collapse');
const headerId = `${baseId}-header`;
const panelId = `${baseId}-panel`;
const headerEl = ref<HTMLButtonElement | null>(null);

const isOpen = computed(() => (parent ? parent.isOpen(props.name) : localOpen.value));
const isDisabled = computed(() => props.disabled || parent?.disabled.value === true);

const toggle = (): void => {
  if (isDisabled.value) return;
  if (parent) {
    parent.toggle(props.name);
    return;
  }
  localOpen.value = !localOpen.value;
};

onMounted(() => {
  if (headerEl.value) parent?.registerHeader(headerEl.value);
});
onBeforeUnmount(() => {
  if (headerEl.value) parent?.unregisterHeader(headerEl.value);
});
</script>

<template>
  <section class="u-collapse-item" :class="{ 'is-open': isOpen, 'is-disabled': isDisabled }">
    <h3 class="u-collapse-item__heading">
      <button
        :id="headerId"
        ref="headerEl"
        type="button"
        class="u-collapse-item__header"
        :aria-expanded="isOpen ? 'true' : 'false'"
        :aria-controls="panelId"
        :disabled="isDisabled"
        @click="toggle"
      >
        <span class="u-collapse-item__title">
          <slot name="title">{{ title }}</slot>
        </span>
        <span v-if="$slots.extra" class="u-collapse-item__extra" @click.stop>
          <slot name="extra" />
        </span>
        <svg
          class="u-collapse-item__chevron"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="m4 6 4 4 4-4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
    </h3>
    <div
      v-show="isOpen"
      :id="panelId"
      class="u-collapse-item__panel"
      role="region"
      :aria-labelledby="headerId"
    >
      <div class="u-collapse-item__content"><slot /></div>
    </div>
  </section>
</template>

<style scoped>
.u-collapse-item {
  background: var(--uilo-color-bg-surface);
}

.u-collapse-item__heading {
  margin: 0;
  font-size: inherit;
  font-weight: inherit;
}

.u-collapse-item__header {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  box-sizing: border-box;
  width: 100%;
  min-height: var(--uilo-size-40);
  padding: var(--uilo-space-2) var(--uilo-space-4);
  color: var(--uilo-color-text-primary);
  font-family: inherit;
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
  text-align: start;
  background: transparent;
  border: 0;
  cursor: pointer;
}

.u-collapse-item__header:hover {
  background: var(--uilo-color-bg-subtle);
}

.u-collapse-item__header:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: calc(-1 * var(--uilo-focus-ring-offset));
}

.u-collapse-item__header:disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
  background: transparent;
}

.u-collapse-item__title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u-collapse-item__extra {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
  color: var(--uilo-color-text-muted);
  font-weight: var(--uilo-font-weight-regular);
}

.u-collapse-item__chevron {
  flex-shrink: 0;
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
  color: var(--uilo-color-text-muted);
  transition: transform var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-collapse-item.is-open .u-collapse-item__chevron {
  transform: rotate(180deg);
}

.u-collapse-item__panel {
  outline: none;
}

.u-collapse-item__content {
  padding: 0 var(--uilo-space-4) var(--uilo-space-4);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-normal);
}

@media (prefers-reduced-motion: reduce) {
  .u-collapse-item__chevron {
    transition: none;
  }
}
</style>
