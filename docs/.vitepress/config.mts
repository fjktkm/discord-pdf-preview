import { defineConfig } from 'vitepress'
import { setDefaultTheme } from './default-theme'

const base = (process.env.PAGES_BASE_PATH || '') + '/'

function locale(en: boolean) {
  const localePath = en ? '/en/' : '/ja/'
  const guide = {
    text: en ? 'How to use' : '使い方',
    items: [
      { text: en ? 'Installation' : 'サーバーに追加する', link: localePath + 'guide/install' },
      { text: en ? 'Preview an existing attachment' : '投稿済みの PDF を見る', link: localePath + 'guide/context-menu' },
      { text: en ? 'Upload a new PDF' : '手元の PDF を送る', link: localePath + 'guide/slash-command' },
    ],
  }
  const terms = en ? 'Terms of Service' : '利用規約'
  const privacy = en ? 'Privacy Policy' : 'プライバシーポリシー'
  return {
    label: en ? 'English' : '日本語',
    lang: en ? 'en' : 'ja',
    title: en ? 'PDF Preview: Discord Bot for Previewing PDFs' : 'PDF Preview: Discord で PDF をプレビューしよう',
    description: en ? 'Preview PDFs as images in Discord.' : 'Discord で PDF をページごとの画像に変換する Bot です。',
    themeConfig: {
      nav: [
        { text: guide.text, link: guide.items[0].link, activeMatch: '^' + localePath + 'guide/' },
        { text: terms, link: localePath + 'terms' },
        { text: privacy, link: localePath + 'privacy' },
      ],
      sidebar: { [localePath + 'guide/']: [guide] },
      outline: { label: en ? 'On this page' : 'このページの内容', level: [2, 3] as [number, number] },
    },
  }
}

export default defineConfig({
  base,
  title: 'PDF Preview',
  vite: {
    esbuild: { supported: { destructuring: true } },
    optimizeDeps: { esbuildOptions: { supported: { destructuring: true } } },
  },
  head: [
    ['script', {}, `(${setDefaultTheme.toString()})()`],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: base + 'favicon.svg' }],
    ['style', {}, `
      :root {
        --vp-font-family-base: sans-serif;
        --vp-font-family-mono: monospace;
        --vp-c-brand-1: #ff3344;
        --vp-c-brand-2: #ff5261;
        --vp-c-brand-3: #ff3344;
        --vp-c-brand-soft: rgba(255, 51, 68, 0.12);
      }
      .dark {
        --vp-c-brand-1: #ff5261;
        --vp-c-brand-2: #ff6572;
        --vp-c-brand-soft: rgba(255, 51, 68, 0.18);
      }
      .VPNavBarTitle .logo, .VPHero .image-src { border-radius: 50%; }
    `],
  ],
  locales: { ja: locale(false), en: locale(true) },
  themeConfig: {
    siteTitle: 'PDF Preview',
    logo: '/discord-pdf-preview.png',
    socialLinks: [{ icon: 'github', link: 'https://github.com/fjktkm/discord-pdf-preview' }],
  },
})
