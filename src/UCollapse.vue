<script lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { computed, provide, ref, type ComputedRef, type InjectionKey } from 'vue';

/** 面板标识。
 * @en Panel identifier. */
export type CollapseName = string | number;

/** 折叠面板属性。
 * @en Collapse props. */
export interface Props {
  /** 当前展开的面板集合；传入时受控。
   * @en Currently open panels; controlled when provided. */
  modelValue?: CollapseName[];
  /**
   * 非受控时的初始展开项。
   * @default []
   * @en Initially open panels when uncontrolled.
   */
  defaultValue?: CollapseName[];
  /**
   * 手风琴模式：同时最多展开一项。
   * @default false
   * @en Accordion mode: at most one panel is open at a time.
   */
  accordion?: boolean;
  /**
   * 是否显示外边框与分隔线。
   * @default true
   * @en Whether to show the outer border and separators.
   */
  bordered?: boolean;
  /**
   * 禁用全部面板交互。
   * @default false
   * @en Disable all panel interaction.
   */
  disabled?: boolean;
}

/** 折叠面板事件。
 * @en Collapse events. */
export interface Emits {
  /** 展开集合变化。
   * @en Emitted when the open panel set changes. */
  'update:modelValue': [value: CollapseName[]];
  /** 用户操作后的展开集合。
   * @en Emitted with the open panel set after user interaction. */
  change: [value: CollapseName[]];
}

/** 折叠面板插槽。
 * @en Collapse slots. */
export interface Slots {
  /** 面板列表。
   * @en Panel list. */
  default: () => unknown;
}

/** 折叠面板上下文。 */
export interface CollapseContext {
  isOpen: (name: CollapseName) => boolean;
  toggle: (name: CollapseName) => void;
  disabled: ComputedRef<boolean>;
  registerHeader: (element: HTMLElement) => void;
  unregisterHeader: (element: HTMLElement) => void;
}

/** 折叠面板上下文注入键。 */
export const COLLAPSE_KEY: InjectionKey<CollapseContext> = Symbol.for('uilo-collapse');
</script>

<script setup lang="ts">
const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  defaultValue: () => [],
  accordion: false,
  bordered: true,
  disabled: false,
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UCollapse', rawProps);
defineSlots<Slots>();

const inner = ref<CollapseName[]>([...props.defaultValue]);
const controlled = computed(() => props.modelValue !== undefined);
const openNames = computed(() => (controlled.value ? (props.modelValue ?? []) : inner.value));

const isOpen = (name: CollapseName): boolean => openNames.value.includes(name);

const commit = (next: CollapseName[]): void => {
  if (!controlled.value) inner.value = next;
  emit('update:modelValue', next);
  emit('change', next);
};

const toggle = (name: CollapseName): void => {
  if (props.disabled) return;
  if (props.accordion) {
    commit(isOpen(name) ? [] : [name]);
    return;
  }
  commit(
    isOpen(name) ? openNames.value.filter((item) => item !== name) : [...openNames.value, name],
  );
};

const headers = ref<HTMLElement[]>([]);
const registerHeader = (element: HTMLElement): void => {
  if (!headers.value.includes(element)) headers.value = [...headers.value, element];
};
const unregisterHeader = (element: HTMLElement): void => {
  headers.value = headers.value.filter((item) => item !== element);
};

const resolvedDisabled = computed(() => props.disabled);
provide(COLLAPSE_KEY, {
  isOpen,
  toggle,
  disabled: resolvedDisabled,
  registerHeader,
  unregisterHeader,
});

const onKeydown = (event: KeyboardEvent): void => {
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
  const target = event.target as HTMLElement | null;
  if (!target) return;
  const ordered = [...headers.value]
    .filter((header) => header.isConnected)
    .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  const index = ordered.indexOf(target);
  if (index === -1) return;
  event.preventDefault();
  let next = index;
  if (event.key === 'ArrowDown') next = (index + 1) % ordered.length;
  if (event.key === 'ArrowUp') next = (index - 1 + ordered.length) % ordered.length;
  if (event.key === 'Home') next = 0;
  if (event.key === 'End') next = ordered.length - 1;
  ordered[next]?.focus();
};
</script>

<template>
  <div class="u-collapse" :class="{ 'is-bordered': bordered }" @keydown="onKeydown">
    <slot />
  </div>
</template>

<style scoped>
.u-collapse {
  font-family: var(--uilo-font-sans);
}

.u-collapse.is-bordered {
  overflow: hidden;
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
}

.u-collapse.is-bordered :deep(.u-collapse-item + .u-collapse-item) {
  border-top: var(--uilo-border-width-hairline) solid var(--uilo-color-border-subtle);
}
</style>
