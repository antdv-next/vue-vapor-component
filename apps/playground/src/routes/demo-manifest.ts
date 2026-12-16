import type { RouteRecordRaw } from 'vue-router'

export interface DemoCase {
  name: string
  label: string
}

export interface DemoGroup {
  component: string
  label: string
  cases: DemoCase[]
}

export const demoManifest: DemoGroup[] = [
  {
    component: 'checkbox',
    label: 'Checkbox',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'collapse',
    label: 'Collapse',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'cascader',
    label: 'Cascader',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'color-picker',
    label: 'ColorPicker',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'dialog',
    label: 'Dialog',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'drawer',
    label: 'Drawer',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'dropdown',
    label: 'Dropdown',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'image',
    label: 'Image',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'input',
    label: 'Input',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'input-number',
    label: 'InputNumber',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'listy',
    label: 'Listy',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'menu',
    label: 'Menu',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'mentions',
    label: 'Mentions',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'mutate-observer',
    label: 'MutateObserver',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'notification',
    label: 'Notification',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'overflow',
    label: 'Overflow',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'pagination',
    label: 'Pagination',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'picker',
    label: 'Picker',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'portal',
    label: 'Portal',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'progress',
    label: 'Progress',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'qrcode',
    label: 'QRCode',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'rate',
    label: 'Rate',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'resize-observer',
    label: 'ResizeObserver',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'segmented',
    label: 'Segmented',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'select',
    label: 'Select',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'slick',
    label: 'Slick',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'slider',
    label: 'Slider',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'steps',
    label: 'Steps',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'switch',
    label: 'Switch',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'tabs',
    label: 'Tabs',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'textarea',
    label: 'TextArea',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'table',
    label: 'Table',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'tour',
    label: 'Tour',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'trigger',
    label: 'Trigger',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'tree',
    label: 'Tree',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'tree-select',
    label: 'TreeSelect',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'upload',
    label: 'Upload',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
  {
    component: 'virtual-list',
    label: 'VirtualList',
    cases: [{ name: 'basic', label: 'Basic' }],
  },
]

// Auto-generate routes from demoManifest: /<component>/<case>
//
// Each record mounts the same demo twice via named views:
//   - `default` → demos/vdom/*   (rendered by the VDOM app's <RouterView />)
//   - `vapor`   → demos/vapor/*  (rendered by the Vapor app's <RouterView name="vapor" />)
// One router drives both apps, so navigation never needs manual syncing.
const demoRoutes: RouteRecordRaw[] = demoManifest.flatMap(
  ({ component, cases }) =>
    cases.map(caseItem => ({
      path: `/${component}/${caseItem.name}`,
      // Literal paths carry no dynamic params, so the pane titles read these
      // meta fields instead of parsing `route.params`.
      meta: { component, case: caseItem.name },
      components: {
        default: () =>
          import(`../demos/vdom/${component}/${caseItem.name}.vue`),
        vapor: () => import(`../demos/vapor/${component}/${caseItem.name}.vue`),
      },
    })),
)

// Single-case components: /<component> redirects to /<component>/basic
const singleCaseRedirects: RouteRecordRaw[] = demoManifest
  .filter(item => item.cases.length === 1)
  .map(item => ({
    path: `/${item.component}`,
    redirect: `/${item.component}/${item.cases[0].name}`,
  }))

export const allRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('../components/Home.vue'),
  },
  ...demoRoutes,
  ...singleCaseRedirects,
]
