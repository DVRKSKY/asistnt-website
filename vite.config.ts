import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

function nonBlockingCss(): Plugin {
  return {
    name: 'non-blocking-css',
    enforce: 'post',
    transformIndexHtml(html) {
      return html.replace(
        /<link([^>]*?) rel="stylesheet"([^>]*?) href="([^"]+\.css)"([^>]*)>/g,
        (
          _match,
          beforeRel: string,
          betweenRelHref: string,
          href: string,
          afterHref: string,
        ) => {
          const attrs = `${beforeRel}${betweenRelHref}${afterHref}`
            .replace(/\smedia="[^"]*"/g, '')
            .replace(/\sonload="[^"]*"/g, '')
          return (
            `<link${attrs} rel="stylesheet" href="${href}" media="print" onload="this.media='all'">` +
            `<noscript><link rel="stylesheet" href="${href}"></noscript>`
          )
        },
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss(), nonBlockingCss()],
})
