import { createRouter as _createRouter, createWebHashHistory } from 'vue-router'

import { allRoutes } from './demo-manifest'

/**
 * One router drives both playground panes.
 *
 * Every demo route mounts two named views (see `demo-manifest.ts`): the VDOM app
 * renders `default` through its `<RouterView />`, the Vapor app renders `vapor`
 * through `<RouterView name="vapor" />`. `router.install()` supports multiple
 * apps (`installedApps`), so both apps `use()` this same instance and stay in
 * sync with no extra wiring.
 */
export function createRouter() {
  return _createRouter({
    history: createWebHashHistory('/vue-vapor-component/'),
    routes: allRoutes,
  })
}
