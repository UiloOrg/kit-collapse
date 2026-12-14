import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'component',
      name: 'UCollapse',
      slug: 'collapse',
      siteId: 'kit',
      sitePath: 'components/collapse',
      category: { 'zh-CN': '布局', 'en-US': 'Layout' },
      since: '0.2.0',
      examplesOrder: ['BasicDemo', 'FeaturesDemo'],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
