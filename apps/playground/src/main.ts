import { RouterLink, RouterView } from 'vue-router/experimental/vapor'
import { createApp, createVaporApp, vaporInteropPlugin } from 'vue'

import RouterApp from './RouterApp.vue'
import { createRouter } from './routes'
import VaporHost from './VaporHost.vue'

// Both panes are separate apps over the SAME router instance: the left one is
// VDOM, the right one is Vapor. Demo routes mount two named views, so the VDOM
// app renders `default` while the Vapor app renders `vapor` — one navigation
// updates both, with no manual syncing.
const router = createRouter()

createApp(RouterApp).use(vaporInteropPlugin).use(router).mount('#app')

const vaporApp = createVaporApp(VaporHost)
vaporApp.use(router)
// Vapor apps do not get the VDOM components auto-registered (`install()` only
// registers them when `!app.vapor`), so register the Vapor ones explicitly.
vaporApp.component('RouterLink', RouterLink)
vaporApp.component('RouterView', RouterView)
// Resolve the initial route before mounting so the first paint already shows the
// demo matching the current URL.
router.isReady().then(() => vaporApp.mount('#vapor'))
