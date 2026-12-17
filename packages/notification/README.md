# Notification

通知提醒。基于 `@vapor-component/portal` 渲染到指定容器，支持 6 个弹出位置、自动关闭（`duration`）、悬停暂停（`pauseOnHover`）、进度条（`showProgress`）、堆叠（`stack`）等能力。可通过 `useNotification()` hook 的命令式 API（`open` / `close` / `destroy`）使用，也可以直接使用 `Notification` / `NotificationList` / `Notifications` 组件。

## Props

### NotificationProps

`NotificationProps`（定义于 `src/interface.ts`）：

| 名称              | 类型                      | 默认值              | 说明                                                                                                                     |
| ----------------- | ------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| prefixCls         | `string`                  | `'vc-notification'` | 样式类前缀                                                                                                               |
| classNames        | `NotificationClassNames`  | `undefined`         | 语义化类名：`wrapper` \| `root` \| `icon` \| `section` \| `title` \| `description` \| `actions` \| `close` \| `progress` |
| styles            | `NotificationStyles`      | `undefined`         | 语义化样式                                                                                                               |
| components        | `ComponentsType`          | `undefined`         | 自定义内部组件（如 `progress`）                                                                                          |
| title             | `VueNode`                 | `undefined`         | 标题（可接受 string \| number \| VNode）                                                                                 |
| description       | `VueNode`                 | `undefined`         | 描述（可接受 string \| number \| VNode）                                                                                 |
| icon              | `VueNode`                 | `undefined`         | 图标（可接受 string \| number \| VNode）                                                                                 |
| actions           | `VueNode`                 | `undefined`         | 操作区内容（可接受 string \| number \| VNode）                                                                           |
| role              | `string`                  | `'alert'`           | 通知根节点的 `role` 属性                                                                                                 |
| closable          | `ClosableType`            | `undefined`         | 是否可关闭及关闭配置（`boolean \| ClosableConfig \| null \| undefined`）                                                 |
| offset            | `number`                  | `undefined`         | 垂直偏移量（用于离开过渡期间保持位置）                                                                                   |
| notificationIndex | `number`                  | `undefined`         | 通知索引（用于堆叠定位）                                                                                                 |
| stackInThreshold  | `boolean`                 | `undefined`         | 是否处于堆叠阈值内                                                                                                       |
| duration          | `number \| false \| null` | `4.5`               | 自动关闭时间（秒），`false` 或 `null` 不自动关闭                                                                         |
| showProgress      | `boolean`                 | `undefined`         | 是否显示关闭进度条                                                                                                       |
| hovering          | `boolean`                 | `undefined`         | 是否处于悬停状态（由外层列表传入）                                                                                       |
| pauseOnHover      | `boolean`                 | `true`              | 鼠标悬停时是否暂停计时                                                                                                   |

> `ClosableConfig` = `{ closeIcon?: VueNode; disabled?: boolean; onClose?: VoidFunction } & Record<`data-${string}`, unknown>`；
> `ClosableType` = `boolean | ClosableConfig | null | undefined`。

### NotificationListProps

`NotificationListProps`（定义于 `src/interface.ts`）：

| 名称         | 类型                         | 默认值              | 说明                                    |
| ------------ | ---------------------------- | ------------------- | --------------------------------------- |
| configList   | `NotificationListConfig[]`   | `[]`                | 通知配置列表                            |
| prefixCls    | `string`                     | `'vc-notification'` | 样式类前缀                              |
| placement    | `Placement`                  | —                   | 弹出位置（必填）                        |
| pauseOnHover | `boolean`                    | `true`              | 鼠标悬停时是否暂停计时                  |
| classNames   | `NotificationListClassNames` | `undefined`         | 语义化类名（含 `list` / `listContent`） |
| styles       | `NotificationListStyles`     | `undefined`         | 语义化样式                              |
| components   | `ComponentsType`             | `undefined`         | 自定义内部组件                          |
| stack        | `StackConfig`                | `undefined`         | 堆叠配置                                |
| motion       | `any`                        | `undefined`         | 过渡配置                                |

### NotificationsProps

`NotificationsProps`（定义于 `src/interface.ts`）：

| 名称         | 类型                        | 默认值              | 说明                   |
| ------------ | --------------------------- | ------------------- | ---------------------- |
| prefixCls    | `string`                    | `'vc-notification'` | 样式类前缀             |
| motion       | `any`                       | `undefined`         | 过渡配置               |
| container    | `HTMLElement \| ShadowRoot` | `undefined`         | 挂载容器               |
| maxCount     | `number`                    | `undefined`         | 最大通知数量           |
| pauseOnHover | `boolean`                   | `undefined`         | 鼠标悬停时是否暂停计时 |
| classNames   | `NotificationClassNames`    | `undefined`         | 语义化类名             |
| styles       | `NotificationStyles`        | `undefined`         | 语义化样式             |
| components   | `ComponentsType`            | `undefined`         | 自定义内部组件         |
| stack        | `StackConfig`               | `undefined`         | 堆叠配置               |

### ContextHolder

`ContextHolder` 为内部组件，用于把 `useNotification` hook 的 `configRef` 渲染为 `Notifications`：

| 名称   | 类型                 | 默认值       | 说明         |
| ------ | -------------------- | ------------ | ------------ |
| config | `NotificationConfig` | `() => ({})` | 通知全局配置 |

### useNotification

`useNotification(rootConfig?: MaybeRef<NotificationConfig>) => NotificationReturn`（定义于 `src/hooks/useNotification.ts`）：

| 名称          | 类型                      | 说明                                                    |
| ------------- | ------------------------- | ------------------------------------------------------- |
| api           | `NotificationAPI`         | 命令式 API：`open(config)` / `close(key)` / `destroy()` |
| ContextHolder | `Component`               | 需要在模板中渲染的上下文占位组件                        |
| configRef     | `Ref<NotificationConfig>` | 全局配置的响应式引用                                    |
| onReady       | `(ref) => void`           | ContextHolder 就绪后回传 Notifications 实例的回调       |

`NotificationConfig` 字段：

| 名称         | 类型                              | 默认值      | 说明                             |
| ------------ | --------------------------------- | ----------- | -------------------------------- |
| prefixCls    | `string`                          | `undefined` | 样式类前缀                       |
| getContainer | `() => HTMLElement \| ShadowRoot` | `undefined` | 挂载容器（默认 `document.body`） |
| motion       | `any`                             | `undefined` | 过渡配置                         |
| closable     | `ClosableType`                    | `undefined` | 全局可关闭配置                   |
| maxCount     | `number`                          | `undefined` | 最大通知数量                     |
| duration     | `number \| false \| null`         | `undefined` | 自动关闭时间（秒）               |
| showProgress | `boolean`                         | `undefined` | 是否显示进度条                   |
| pauseOnHover | `boolean`                         | `undefined` | 悬停暂停                         |
| placement    | `Placement`                       | `undefined` | 默认弹出位置                     |
| classNames   | `NotificationClassNames`          | `undefined` | 语义化类名                       |
| styles       | `NotificationStyles`              | `undefined` | 语义化样式                       |
| components   | `ComponentsType`                  | `undefined` | 自定义内部组件                   |
| onAllRemoved | `VoidFunction`                    | `undefined` | 所有通知关闭后回调               |
| stack        | `StackConfig`                     | `undefined` | 堆叠配置                         |

`NotificationListConfig` = `Partial<Omit<NotificationProps, 'prefixCls' | 'key'>> & NotificationCallbacks & { key: Key; placement?: Placement }`，其中 `NotificationCallbacks` = `{ onClick?: (e: MouseEvent) => void; onMouseEnter?: (e: MouseEvent) => void; onMouseLeave?: (e: MouseEvent) => void; onClose?: VoidFunction }`。

### Progress / NotificationProgressProps

| 名称    | 类型     | 默认值 | 说明       |
| ------- | -------- | ------ | ---------- |
| percent | `number` | —      | 进度百分比 |

## Events

### Notification

| 名称       | 参数              | 说明         |
| ---------- | ----------------- | ------------ |
| click      | `(e: MouseEvent)` | 点击通知     |
| mouseEnter | `(e: MouseEvent)` | 鼠标进入通知 |
| mouseLeave | `(e: MouseEvent)` | 鼠标离开通知 |
| close      | —                 | 关闭通知     |

### NotificationList

| 名称        | 参数                     | 说明                   |
| ----------- | ------------------------ | ---------------------- |
| noticeClose | `(key: Key)`             | 单条通知关闭           |
| allRemoved  | `(placement: Placement)` | 某个位置的通知全部移除 |

### Notifications

| 名称       | 参数 | 说明             |
| ---------- | ---- | ---------------- |
| allRemoved | —    | 所有通知全部移除 |

### ContextHolder

| 名称  | 参数                                                                                                        | 说明                         |
| ----- | ----------------------------------------------------------------------------------------------------------- | ---------------------------- |
| ready | `(ref: { open: (config: NotificationListConfig) => void; close: (key: Key) => void; destroy: () => void })` | Notifications 实例就绪后回传 |

> 事件类型使用驼峰命名（`mouseEnter`/`mouseLeave`/`noticeClose`/`allRemoved`/`ready`），SFC 模板中 `@mouse-enter` 或 `@mouseEnter` 均可监听，Vue 会自动做 camelCase/kebab-case 匹配。

## Slots

### Notification

Notification 组件没有默认插槽，内容通过以下具名插槽提供：

| 名称        | 作用域 | 说明                     |
| ----------- | ------ | ------------------------ |
| title       | —      | 标题内容                 |
| description | —      | 描述内容                 |
| icon        | —      | 图标内容                 |
| actions     | —      | 操作区内容               |
| closeIcon   | —      | 关闭按钮图标（默认 `×`） |

## Expose

### Notification

| 名称          | 类型                          | 说明          |
| ------------- | ----------------------------- | ------------- |
| nativeElement | `Ref<HTMLDivElement \| null>` | 通知 DOM 引用 |

### Notifications

| 名称    | 类型                                       | 说明         |
| ------- | ------------------------------------------ | ------------ |
| open    | `(config: NotificationListConfig) => void` | 打开一条通知 |
| close   | `(key: Key) => void`                       | 关闭指定通知 |
| destroy | `() => void`                               | 清空所有通知 |

### ContextHolder

| 名称            | 类型                       | 说明                   |
| --------------- | -------------------------- | ---------------------- |
| notificationRef | `Ref<HTMLElement \| null>` | Notifications 实例引用 |

## 与 @v-c 差异

| @v-c (vdom)                                                                           | vapor SFC                                                                                                                                |
| ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `useNotification()` 返回 `[api, contextHolder]` tuple                                 | 返回 `{ api, ContextHolder, configRef, onReady }` 对象                                                                                   |
| Hook 内部用 vdom wrapper（`Holder` + `<component :is>`）渲染                          | 由调用方在模板中直接写 `<ContextHolder :config="configRef" :on-ready="onReady" />`，新增 `configRef` 与 `onReady` 作为桥接               |
| `Notifications` 通过 `renderNotifications` prop 自定义渲染                            | 未实现 `renderNotifications`                                                                                                             |
| `Notification` 的 `onClick` / `onMouseEnter` / `onMouseLeave` / `onClose` 为函数 prop | 改为 `@click` / `@mouse-enter` / `@mouse-leave` / `@close` 事件；`title` / `description` / `icon` / `actions` / `closeIcon` 改为具名插槽 |
| `notification` 通过 `props` prop 透传原生 HTML 属性                                   | 未实现 `props` prop（通过 `attrs` 透传）                                                                                                 |
| `NotificationList` 的 `onNoticeClose` / `onAllRemoved` 为函数 prop                    | 改为 `@noticeClose` / `@allRemoved` 事件                                                                                                 |
| `Notifications` 的 `onAllRemoved` 为函数 prop                                         | 改为 `@allRemoved` 事件                                                                                                                  |
| `components.progress?: Component<NotificationProgressProps>`                          | 类型为 `any`                                                                                                                             |

> 注：`prefixCls`、`duration`、`showProgress`、`pauseOnHover`、`placement`、`maxCount`、`stack` 等非 VueNode 类型的值仍通过 props 传递。
> `title`、`description`、`icon`、`actions` 为 VueNode 类型，当前通过具名插槽传入；对应的 `NotificationProps` 仍保留这些字段以兼容 `NotificationListConfig`。
> 事件如果是在 jsx/tsx 中使用，则仍以 `onXxx={xx}` 触发；插槽如果是在 jsx/tsx 中使用，则以 `v-slots={{ slotName: () => <Comp/> }}` 形式使用。

---

## vapor SFC 的一些差异

configRef 和 onReady 是为了让 useNotification hook 在 Vapor 模式下能够与 ContextHolder 建立连接而产生的两个产物，它们的存在完全是 Vapor 模式下的架构约束所致

### configRef

`const configRef = computed(() => unref(rootConfig) || {})`
只是把传入的 rootConfig（可能是 MaybeRef）包成一个计算 ref，方便作为 prop 传给 ContextHolder：
`<ContextHolder :config="configRef" :on-ready="onReady" />`

本质上就是 props.config 的响应式引用。目标仓库的 tuple API [api, ContextHolder] 中，ContextHolder 在 `<script setup>` 中直接以 JSX/组件形式渲染，config 通过作用域内变量自动捕获，不需要显式暴露一个 ref
传下去。这里因为改成了 纯 Vapor SFC + props，必须走 prop 传参，所以需要一个可传的 ref。

### onReady — 这是真正的设计差异所在

作用：让 hook 拿到 ContextHolder 内部的 Notifications 组件实例引用。

调用链：
useNotification 内部
notificationRef (shallowRef, 初始为 undefined)
↓
返回 onReady 回调 → demo 传给 ContextHolder
↓
ContextHolder onMounted → useTemplateRef('notificationRef') 解析
↓
watch(internalRef) → 调用 props.onReady(Notifications实例)
↓
hook 内部：notificationRef.value = ref → dispatchTasks()

为什么必须有这个桥接？因为目标仓库的 hook 内部有一个 vdom wrapper（Holder / defineComponent），用 `<component :is="ContextHolder">`包裹，ref 自然通过父子组件链传递，不需要 callback bridge。

但 Vapor 模式下 defineComponent 会触发 "returned non-block value" 警告，不能用。于是改成 demo 中直接写 `<ContextHolder>`，hook 就拿不到内部的 Notifications ref 了。onReady 就是让 ContextHolder 反向通知 hook
"我准备好了" 的回调通道，从而让 taskQueue 能在 ref 就绪后派发。

---

总结：这两个都是 Vapor 模式下"没有 vdom wrapper"这个约束的补偿方案。如果未来能在 Vapor 里安全地用 wrapper，或者换一种方式让 hook 直接拿到 ref（比如提供/inject），它们就可以消失。
