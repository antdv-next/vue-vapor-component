# Dialog

弹窗组件（默认导出 `DialogWrap`），提供模态对话框、遮罩、标题、页脚、关闭按钮等能力。

## Props

| 名称                   | 类型                               | 默认值        | 说明                                                                           |
| ---------------------- | ---------------------------------- | ------------- | ------------------------------------------------------------------------------ |
| visible                | `boolean`                          | `false`       | 是否可见                                                                       |
| keyboard               | `boolean`                          | `true`        | 是否支持 Esc 关闭                                                              |
| mask                   | `boolean`                          | `true`        | 是否显示遮罩                                                                   |
| maskClosable           | `boolean`                          | `true`        | 点击遮罩是否关闭                                                               |
| closable               | `boolean \| ClosableType`          | `true`        | 是否显示关闭按钮；对象形式可配置 `closeIcon`/`disabled`/`afterClose`           |
| destroyOnHidden        | `boolean`                          | `false`       | 隐藏时是否销毁内容                                                             |
| forceRender            | `boolean`                          | `false`       | 是否强制渲染（即使不可见）                                                     |
| focusTriggerAfterClose | `boolean`                          | `true`        | 关闭后是否聚焦回触发元素                                                       |
| focusTrap              | `boolean`                          | `undefined`   | 是否锁定焦点（默认锁定）                                                       |
| prefixCls              | `string`                           | `'vc-dialog'` | 样式类前缀                                                                     |
| className              | `string`                           | `undefined`   | 自定义类名                                                                     |
| rootClassName          | `string`                           | `undefined`   | 根元素自定义类名                                                               |
| style                  | `CSSProperties`                    | `undefined`   | 面板样式                                                                       |
| rootStyle              | `CSSProperties`                    | `undefined`   | 根元素样式                                                                     |
| title                  | `string`                           | `undefined`   | 标题文本（element 请通过 `#header` 插槽渲染）                                  |
| footer                 | `string`                           | `undefined`   | 底部文本（element 请通过 `#footer` 插槽渲染）                                  |
| modalRender            | `(node: VueNode) => VueNode`       | `undefined`   | 自定义渲染（模板中通过 `#modalRender` slot 使用）                              |
| width                  | `string \| number`                 | `undefined`   | 弹窗宽度                                                                       |
| height                 | `string \| number`                 | `undefined`   | 弹窗高度                                                                       |
| zIndex                 | `number`                           | `undefined`   | z-index                                                                        |
| mousePosition          | `{ x: number; y: number } \| null` | `undefined`   | 鼠标位置（用于缩放动画原点）                                                   |
| transitionName         | `string`                           | `undefined`   | 弹窗过渡动画名                                                                 |
| maskTransitionName     | `string`                           | `undefined`   | 遮罩过渡动画名                                                                 |
| animation              | `any`                              | `undefined`   | 弹窗动画                                                                       |
| maskAnimation          | `any`                              | `undefined`   | 遮罩动画                                                                       |
| getContainer           | `GetContainer \| false`            | `undefined`   | 挂载容器                                                                       |
| bodyProps              | `any`                              | `undefined`   | 传递给 body 的额外属性                                                         |
| maskProps              | `any`                              | `undefined`   | 传递给遮罩的额外属性                                                           |
| wrapProps              | `any`                              | `undefined`   | 传递给 wrap 的额外属性                                                         |
| classNames             | `ModalClassNames`                  | `undefined`   | 语义化类名                                                                     |
| styles                 | `ModalStyles`                      | `undefined`   | 语义化样式                                                                     |
| panelRef               | `any`                              | `undefined`   | 面板 DOM 引用                                                                  |
| afterClose             | `() => void`                       | `undefined`   | 关闭动画结束后回调（同时透出 `afterClose` emit）                               |
| afterOpenChange        | `(visible: boolean) => void`       | `undefined`   | 打开状态变化回调（prop 声明于接口但未接入；公共透出走 `afterOpenChange` emit） |
| wrapStyle              | `Record<string, any>`              | `undefined`   | （已废弃）请使用 `styles.wrapper`                                              |
| bodyStyle              | `Record<string, any>`              | `undefined`   | （已废弃）请使用 `styles.body`                                                 |
| maskStyle              | `Record<string, any>`              | `undefined`   | （已废弃）请使用 `styles.mask`                                                 |
| wrapClassName          | `string`                           | `undefined`   | （已废弃）请使用 `classNames.wrapper`                                          |

> `SemanticName` 联合类型：`'header' | 'body' | 'footer' | 'container' | 'title' | 'wrapper' | 'mask' | 'close'`
> `ModalClassNames = Partial<Record<SemanticName, string>>`，`ModalStyles = Partial<Record<SemanticName, CSSProperties>>`
> `ClosableType = { closeIcon?: VueNode; disabled?: boolean; afterClose?: () => any }`
> `title`、`footer` 仅接受 `string`；需要 element（VNode）时请使用 `#header` / `#footer` 插槽。

## Events

| 名称            | 参数              | 说明                       |
| --------------- | ----------------- | -------------------------- |
| close           | `(e?: any)`       | 关闭（点击关闭按钮或遮罩） |
| afterClose      | `—`               | 关闭动画结束后触发         |
| afterOpenChange | `(open: boolean)` | 打开状态变化时触发         |

> 事件类型使用驼峰命名（`afterClose`/`afterOpenChange`），SFC 模板中仍以 a-b 式监听（`@after-close`/`@after-open-change`），Vue 自动做 camelCase/kebab-case 匹配。
> `afterClose` 仍保留为 prop 回调（`DialogWrap` 内部调用）；`afterOpenChange` prop 声明于接口但未接入，公共透出走 emit。

## Slots

| 名称        | 作用域 | 说明                                                |
| ----------- | ------ | --------------------------------------------------- |
| default     | —      | 弹窗内容（body）                                    |
| header      | —      | 自定义标题区域（提供时覆盖默认 `title` prop 渲染）  |
| footer      | —      | 自定义底部区域（提供时覆盖默认 `footer` prop 渲染） |
| closeIcon   | —      | 自定义关闭图标                                      |
| modalRender | —      | 自定义渲染（包裹整个弹窗容器）                      |

## 与 @v-c 差异

| @v-c (vdom)                    | vapor SFC                                                                                 |
| ------------------------------ | ----------------------------------------------------------------------------------------- |
| `onClose` prop                 | `@close` 事件                                                                             |
| `afterOpenChange` prop（回调） | `afterOpenChange` emit 透出（驼峰类型，SFC 中 `@after-open-change`）；prop 仍声明但未调用 |
| `children` prop                | 默认插槽 `<slot></slot>`                                                                  |
| `title` prop（`VueNode`）      | `title` prop（仅 `string`）；element 走 `#header` 插槽                                    |
| `footer` prop（`VueNode`）     | `footer` prop（仅 `string`）；element 走 `#footer` 插槽                                   |
| `modalRender` prop（函数）     | `#modalRender` slot                                                                       |
| `closeIcon` prop（顶层）       | 仅 `closable.closeIcon`（`ClosableType`）；渲染以 `#closeIcon` slot 为准                  |
| `scrollLock` prop              | 未实现（vapor 无 body 滚动锁定 prop）                                                     |
| `Portal`（`@v-c/portal`）      | `Portal`（`@vapor-component/portal`）                                                     |

> 注：`string`、`number`、`boolean` 等非 VueNode 类型的值仍通过 props 传递，不受此差异影响。
> `title`、`footer` 仅接受 `string`，需要 element 时通过 `#header` / `#footer` 插槽；`modalRender`、`closeIcon` 通过 slot 覆盖。
