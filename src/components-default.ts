import type {
  Props as UCollapseProps,
  Emits as UCollapseEmits,
  Slots as UCollapseSlots,
} from './UCollapse.vue';
import type { Props as UCollapseItemProps, Slots as UCollapseItemSlots } from './UCollapseItem.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';


declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UCollapse?: UiloComponentDefault<UCollapseProps, UCollapseEmits, UCollapseSlots>;
    UCollapseItem?: UiloComponentDefault<UCollapseItemProps, object, UCollapseItemSlots>;
  }
}
