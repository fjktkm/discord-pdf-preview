import PhotoSwipeLightbox from 'photoswipe/lightbox'
import 'photoswipe/style.css'
import { onContentUpdated, useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { onUnmounted } from 'vue'
import { setDefaultTheme } from '../default-theme'
import './screenshots.css'

if (import.meta.env.DEV && !import.meta.env.SSR) setDefaultTheme()

export default {
  extends: DefaultTheme,
  setup() {
    const { lang } = useData()
    let gallery: PhotoSwipeLightbox | undefined
    onContentUpdated(() => {
      gallery?.destroy()
      const container = document.querySelector<HTMLElement>('.VPDoc .vp-doc')
      if (!container) return

      const ja = lang.value === 'ja'
      gallery = new PhotoSwipeLightbox({
        gallery: container,
        children: 'a[href*="/screenshots/"]',
        pswpModule: () => import('photoswipe'),
        closeTitle: ja ? '閉じる' : 'Close',
        zoomTitle: ja ? '拡大・縮小' : 'Zoom',
        arrowPrevTitle: ja ? '前の画像' : 'Previous image',
        arrowNextTitle: ja ? '次の画像' : 'Next image',
        loop: false,
        bgOpacity: 0.9,
      })
      gallery.addFilter('domItemData', (data, element) => {
        const image = element.querySelector('img')
        if (image) {
          data.width = image.naturalWidth
          data.height = image.naturalHeight
        }
        return data
      })
      gallery.init()
    })
    onUnmounted(() => gallery?.destroy())
  },
}
