import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h, nextTick, ref } from 'vue';

import { UCollapse, UCollapseItem } from '../src';

const createCollapse = (
  collapseProps: Record<string, unknown> = {},
  itemProps: Record<string, unknown>[] = [
    { name: 'a', title: 'A' },
    { name: 'b', title: 'B' },
  ],
) =>
  mount(UCollapse, {
    props: collapseProps,
    slots: {
      default: () =>
        itemProps.map((props) =>
          h(UCollapseItem, props, { default: () => `content-${String(props.name)}` }),
        ),
    },
    attachTo: document.body,
  });

describe('UCollapse', () => {
  it('默认收起，defaultValue 控制初始展开', () => {
    const closed = createCollapse();
    expect(closed.find('.u-collapse-item__panel').isVisible()).toBe(false);
    expect(closed.find('.u-collapse-item__header').attributes('aria-expanded')).toBe('false');

    const opened = createCollapse({ defaultValue: ['a'] });
    expect(opened.findAll('.u-collapse-item__panel')[0].isVisible()).toBe(true);
    expect(opened.findAll('.u-collapse-item__header')[0].attributes('aria-expanded')).toBe('true');
  });

  it('点击标题切换展开并派发事件', async () => {
    const wrapper = createCollapse();
    await wrapper.findAll('.u-collapse-item__header')[0].trigger('click');
    expect(wrapper.findAll('.u-collapse-item__panel')[0].isVisible()).toBe(true);
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['a']]);
    expect(wrapper.emitted('change')?.at(-1)).toEqual([['a']]);

    await wrapper.findAll('.u-collapse-item__header')[0].trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([[]]);
  });

  it('手风琴模式最多展开一项', async () => {
    const wrapper = createCollapse({ accordion: true });
    await wrapper.findAll('.u-collapse-item__header')[0].trigger('click');
    await wrapper.findAll('.u-collapse-item__header')[1].trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['b']]);
  });

  it('受控时不在内部修改展开状态', async () => {
    const wrapper = createCollapse({ modelValue: [] });
    await wrapper.findAll('.u-collapse-item__header')[0].trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['a']]);
    expect(wrapper.findAll('.u-collapse-item__panel')[0].isVisible()).toBe(false);
  });

  it('禁用项与全局禁用都不响应', async () => {
    const itemDisabled = createCollapse({}, [
      { name: 'a', title: 'A', disabled: true },
      { name: 'b', title: 'B' },
    ]);
    const header = itemDisabled.findAll('.u-collapse-item__header')[0];
    expect(header.attributes('disabled')).toBeDefined();
    await header.trigger('click');
    expect(itemDisabled.emitted('update:modelValue')).toBeUndefined();

    const allDisabled = createCollapse({ disabled: true });
    await allDisabled.findAll('.u-collapse-item__header')[0].trigger('click');
    expect(allDisabled.emitted('update:modelValue')).toBeUndefined();
  });

  it('建立标题与面板的 ARIA 关联', () => {
    const wrapper = createCollapse();
    const header = wrapper.find('.u-collapse-item__header');
    const panel = wrapper.find('.u-collapse-item__panel');
    expect(header.attributes('aria-controls')).toBe(panel.attributes('id'));
    expect(panel.attributes('role')).toBe('region');
    expect(panel.attributes('aria-labelledby')).toBe(header.attributes('id'));
  });

  it('方向键在标题之间移动焦点', async () => {
    const wrapper = createCollapse();
    const headers = wrapper.findAll<HTMLElement>('.u-collapse-item__header');
    headers[0].element.focus();
    await headers[0].trigger('keydown', { key: 'ArrowDown' });
    expect(document.activeElement).toBe(headers[1].element);

    await headers[1].trigger('keydown', { key: 'ArrowUp' });
    expect(document.activeElement).toBe(headers[0].element);
  });

  it('单独使用面板项时在本组件内切换展开', async () => {
    const wrapper = mount(UCollapseItem, {
      props: { name: 'solo', title: '独立' },
      slots: { default: () => '正文' },
    });
    const header = wrapper.find('.u-collapse-item__header');
    expect(header.attributes('aria-expanded')).toBe('false');
    await header.trigger('click');
    expect(header.attributes('aria-expanded')).toBe('true');
    await header.trigger('click');
    expect(header.attributes('aria-expanded')).toBe('false');
    wrapper.unmount();
  });

  it('卸载面板项后从父级标题列表移除', async () => {
    const showFirst = ref(true);
    const wrapper = mount(UCollapse, {
      slots: {
        default: () => [
          showFirst.value
            ? h(UCollapseItem, { name: 'a', title: 'A' }, { default: () => 'A内容' })
            : null,
          h(UCollapseItem, { name: 'b', title: 'B' }, { default: () => 'B内容' }),
        ],
      },
    });
    expect(wrapper.findAll('.u-collapse-item')).toHaveLength(2);
    showFirst.value = false;
    await nextTick();
    expect(wrapper.findAll('.u-collapse-item')).toHaveLength(1);
    wrapper.unmount();
  });

  it('渲染标题、附加内容与正文插槽', () => {
    const wrapper = mount(UCollapse, {
      slots: {
        default: () =>
          h(
            UCollapseItem,
            { name: 'a' },
            {
              title: () => h('span', { 'data-test': 'title' }, '自定义标题'),
              extra: () => h('span', { 'data-test': 'extra' }, '附加'),
              default: () => h('p', { 'data-test': 'content' }, '正文'),
            },
          ),
      },
    });
    expect(wrapper.find('[data-test="title"]').text()).toBe('自定义标题');
    expect(wrapper.find('[data-test="extra"]').text()).toBe('附加');
    expect(wrapper.find('[data-test="content"]').text()).toBe('正文');
  });
});
