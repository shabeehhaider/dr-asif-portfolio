// Build-time only: renders the home page to static HTML so search engines and
// AI crawlers (which often don't run JavaScript) see the full page content.
// Used by scripts/prerender.js. The browser still boots normally via main.js.
import { createSSRApp } from 'vue'
import { createPinia } from 'pinia'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import router from './router/index.js'

export async function render(url = '/') {
  const app = createSSRApp(App)
  app.use(createPinia())
  app.use(router)
  await router.push(url)
  await router.isReady()
  return renderToString(app)
}
