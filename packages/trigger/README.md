# Trigger

## Props

| 名称                       | 类型                                                                           | 默认值               | 说明                                                                     |
| -------------------------- | ------------------------------------------------------------------------------ | -------------------- | ------------------------------------------------------------------------ |
| action                     | `ActionType \| ActionType[]`                                                   | `'hover'`            | 触发方式，ActionType 为 `'hover' \| 'focus' \| 'click' \| 'contextMenu'` |
| showAction                 | `ActionType[]`                                                                 | `undefined`          | 显示触发方式                                                             |
| hideAction                 | `ActionType[]`                                                                 | `undefined`          | 隐藏触发方式                                                             |
| disabled                   | `boolean`                                                                      | `false`              | 临时隐藏弹层，但不重置当前打开状态                                       |
| prefixCls                  | `string`                                                                       | `'vc-trigger-popup'` | 样式类前缀                                                               |
| zIndex                     | `number`                                                                       | `undefined`          | z-index                                                                  |
| stretch                    | `string`                                                                       | `undefined`          | 弹层拉伸方式，包含 `height` \| `minHeight` \| `width` \| `minWidth`      |
| popupVisible               | `boolean`                                                                      | `undefined`          | 控制弹层显示（受控）                                                     |
| defaultPopupVisible        | `boolean`                                                                      | `undefined`          | 默认是否显示弹层（非受控）                                               |
| afterOpenChange            | `(visible: boolean) => void`                                                   | `undefined`          | 弹层显示状态变化动画完成后回调                                           |
| afterPopupVisibleChange    | `(visible: boolean) => void`                                                   | `undefined`          | 已废弃，请使用 `afterOpenChange`                                         |
| getPopupContainer          | `((node: HTMLElement) => HTMLElement) \| false`                                | `undefined`          | 指定弹层挂载容器，`false` 表示不挂载到 Portal                            |
| forceRender                | `boolean`                                                                      | `undefined`          | 强制渲染弹层                                                             |
| autoDestroy                | `boolean`                                                                      | `undefined`          | Portal 关闭时自动销毁                                                    |
| mask                       | `boolean`                                                                      | `undefined`          | 是否显示遮罩                                                             |
| maskClosable               | `boolean`                                                                      | `true`               | 点击遮罩是否关闭                                                         |
| popupMotion                | `any`                                                                          | `undefined`          | 弹层动画配置（CSSMotionProps）                                           |
| maskMotion                 | `any`                                                                          | `undefined`          | 遮罩动画配置（CSSMotionProps）                                           |
| mouseEnterDelay            | `number`                                                                       | `undefined`          | 鼠标移入显示延迟（秒）                                                   |
| mouseLeaveDelay            | `number`                                                                       | `0.1`                | 鼠标移出隐藏延迟（秒）                                                   |
| focusDelay                 | `number`                                                                       | `undefined`          | 聚焦显示延迟（秒）                                                       |
| blurDelay                  | `number`                                                                       | `undefined`          | 失焦隐藏延迟（秒）                                                       |
| popup                      | `VueNode \| (() => VueNode)` (可接受 string \| number \| VNode \| () => VNode) | `undefined`          | 弹层内容                                                                 |
| popupPlacement             | `string`                                                                       | `undefined`          | 弹层显示位置                                                             |
| builtinPlacements          | `BuildInPlacements`                                                            | `{}`                 | 内置位置配置                                                             |
| popupAlign                 | `AlignType`                                                                    | `undefined`          | 弹层对齐配置                                                             |
| popupClassName             | `string`                                                                       | `undefined`          | 弹层类名                                                                 |
| uniqueContainerClassName   | `string`                                                                       | `undefined`          | 透传给 `UniqueProvider` UniqueContainer 的类名                           |
| uniqueContainerStyle       | `CSSProperties`                                                                | `undefined`          | 透传给 `UniqueProvider` UniqueContainer 的样式                           |
| popupStyle                 | `CSSProperties`                                                                | `undefined`          | 弹层样式                                                                 |
| getPopupClassNameFromAlign | `(align: AlignType) => string`                                                 | `undefined`          | 根据对齐信息生成弹层类名                                                 |
| alignPoint                 | `boolean`                                                                      | `undefined`          | 是否对齐到鼠标点击/悬停位置                                              |
| fresh                      | `boolean`                                                                      | `undefined`          | 关闭时是否保持内容更新                                                   |
| unique                     | `boolean`                                                                      | `undefined`          | 与 `UniqueProvider` 配合共享浮动弹层                                     |
| arrow                      | `boolean \| ArrowTypeOuter`                                                    | `undefined`          | 是否显示箭头或箭头配置                                                   |
| mobile                     | `MobileConfig`                                                                 | `undefined`          | 移动端配置（内部使用，覆盖根 props）                                     |

## Events

| 名称               | 参数                                     | 说明         |
| ------------------ | ---------------------------------------- | ------------ |
| openChange         | `(visible: boolean)`                     | 显示状态变化 |
| popupVisibleChange | `(visible: boolean)`                     | 显示状态变化 |
| popupAlign         | `(element: HTMLElement, align: unknown)` | 弹层对齐完成 |
| popupClick         | `(e: MouseEvent)`                        | 点击弹层     |

> 事件类型使用驼峰命名（`openChange`/`popupVisibleChange`/`popupAlign`/`popupClick`），SFC 模板中 `@open-change` 或 `@openChange` 均可监听，Vue 会自动做 camelCase/kebab-case 匹配。

## Slots

| 名称    | 作用域                                                                                                  | 说明                                            |
| ------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| default | `{ open: boolean, trigger: Record<string, any>, setRef: (el: HTMLElement \| Element \| null) => void }` | 触发器子元素，作用域提供触发事件与 ref 绑定方法 |
| popup   | `{}`                                                                                                    | 自定义弹层内容，优先于 `popup` prop             |

## Expose

| 名称          | 类型                                           | 说明                |
| ------------- | ---------------------------------------------- | ------------------- |
| setRef        | `(el: HTMLElement \| Element \| null) => void` | 设置触发器 DOM 引用 |
| nativeElement | `Ref<HTMLElement \| null>`                     | 触发器 DOM 引用     |
| popupElement  | `Ref<HTMLDivElement \| null>`                  | 弹层 DOM 引用       |
| forceAlign    | `() => void`                                   | 强制重新对齐弹层    |

## 与 @v-c 差异

| @v-c (vdom)                              | vapor SFC                                                                                                                |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `children` prop（单个 vnode）            | 默认作用域插槽 `#default="{ open, trigger, setRef }"`，通过 `v-bind="trigger"` 和 `:ref="setRef"` 绑定触发节点           |
| `popup` prop（VueNode 或函数）           | 保留 `popup` prop，新增 `#popup` 具名插槽且优先于 `popup` prop                                                           |
| `onOpenChange` prop                      | `@openChange` 事件（模板中 `@openChange` / `@open-change` 均可，JSX 中写 `onOpenChange`）                                |
| `onPopupVisibleChange` prop              | `@popupVisibleChange` 事件（模板中 `@popupVisibleChange` / `@popup-visible-change` 均可）                                |
| `onPopupAlign` prop                      | `@popupAlign` 事件（模板中 `@popupAlign` / `@popup-align` 均可）                                                         |
| `onPopupClick` prop                      | `@popupClick` 事件（模板中 `@popupClick` / `@popup-click` 均可）                                                         |
| `generateTrigger(PortalComponent)` 工厂  | 直接导出 `Trigger` 组件，无工厂函数                                                                                      |
| 无 `defineSlots`，插槽类型由模板自动推导 | 新增 `TriggerSlots`（`default` / `popup`），在 `Trigger.vue` 中通过 `defineSlots<TriggerSlots>()` 显式声明并从入口导出   |
| 无 `defineEmits` 类型导出                | 新增 `TriggerEmits`（`openChange` / `popupVisibleChange` / `popupAlign` / `popupClick`），从入口导出并用于 `defineEmits` |

> 注：`prefixCls`、`mask`、`maskClosable`、`zIndex`、`fresh`、`unique`、`forceRender`、`autoDestroy` 等非 VueNode 类型的值仍通过 props 传递。
> `arrow.content` 为 VueNode 类型，vapor 中通过 `<component :is="arrow.content">` 渲染，仍走 props。
> 事件如果是在 jsx/tsx 中使用，则仍以 `onXxx={xx}` 触发；插槽如果是在 jsx/tsx 中使用，则以 `v-slots={{ slotName: () => <Comp/> }}` 形式使用。

### UniqueProvider (子组件)

## Props

| 名称             | 类型                                                | 默认值      | 说明                 |
| ---------------- | --------------------------------------------------- | ----------- | -------------------- |
| postTriggerProps | `(options: UniqueShowOptions) => UniqueShowOptions` | `undefined` | 自定义弹层选项的钩子 |

## Slots

| 名称    | 作用域 | 说明                          |
| ------- | ------ | ----------------------------- |
| default | —      | 需要共享弹层的 Trigger 子组件 |

## 与 @v-c 差异

| @v-c (vdom)                                                       | vapor SFC                                                             |
| ----------------------------------------------------------------- | --------------------------------------------------------------------- |
| `UniqueContainer` 在 Popup 内渲染                                 | `UniqueProvider` 已不再渲染 `UniqueContainer`（文件仍存在但未被引用） |
| `TriggerContextKey` / `UniqueContextKey` 用 `Symbol.for` 全局符号 | 改为本地 `Symbol()`，跨包多实例无法共享上下文                         |
