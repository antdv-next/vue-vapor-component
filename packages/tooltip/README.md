# Tooltip

气泡提示。基于 `@vapor-component/trigger` 实现，支持多种触发方式（`hover` / `focus` / `click` / `contextMenu`）、多种弹出位置、箭头、受控 / 非受控可见状态。内容通过 `overlay` prop 或 `#overlay` 插槽提供。

## Props

`TooltipProps`（定义于 `src/interface.ts`，部分字段继承自 `@vapor-component/trigger` 的 `TriggerProps`）：

| 名称                | 类型                                           | 默认值         | 说明                                                                                                                                                                     |
| ------------------- | ---------------------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| builtinPlacements   | `BuildInPlacements`                            | —              | 内置定位配置；缺省使用 `src/placements.ts` 的默认配置                                                                                                                    |
| fresh               | `boolean`                                      | `undefined`    | 每次打开重新渲染弹层                                                                                                                                                     |
| mouseLeaveDelay     | `number`                                       | `0.1`          | 鼠标移出到隐藏的延迟（秒）                                                                                                                                               |
| mouseEnterDelay     | `number`                                       | `0`            | 鼠标移入到显示的延迟（秒）                                                                                                                                               |
| prefixCls           | `string`                                       | `'vc-tooltip'` | 样式类前缀                                                                                                                                                               |
| forceRender         | `boolean`                                      | `undefined`    | 强制渲染弹层（当前实现未透传给内层 Trigger，见「与 @v-c 差异」）                                                                                                         |
| popupVisible        | `boolean`                                      | `undefined`    | 弹层可见（受控，低层；当前实现未透传，见「与 @v-c 差异」）                                                                                                               |
| classNames          | `Partial<Record<SemanticName, string>>`        | `undefined`    | 语义化类名：`root` \| `arrow` \| `container` \| `uniqueContainer`                                                                                                        |
| styles              | `Partial<Record<SemanticName, CSSProperties>>` | `undefined`    | 语义化样式                                                                                                                                                               |
| motion              | `CSSMotionProps`                               | `undefined`    | 弹层过渡配置                                                                                                                                                             |
| trigger             | `ActionType \| ActionType[]`                   | `['hover']`    | 触发方式：`hover` \| `focus` \| `click` \| `contextMenu`                                                                                                                 |
| defaultVisible      | `boolean`                                      | `undefined`    | 默认是否可见                                                                                                                                                             |
| visible             | `boolean`                                      | `undefined`    | 是否可见（受控）                                                                                                                                                         |
| placement           | `string`                                       | `'right'`      | 弹出位置：`top` \| `left` \| `right` \| `bottom` \| `topLeft` \| `topRight` \| `bottomLeft` \| `bottomRight` \| `leftTop` \| `leftBottom` \| `rightTop` \| `rightBottom` |
| afterVisibleChange  | `(visible: boolean) => void`                   | `undefined`    | 可见状态变化后回调                                                                                                                                                       |
| overlay             | `(() => VueNode) \| VueNode`                   | —              | 弹层内容（必填；可接受 string \| number \| VNode \| () => VNode；亦可由 `#overlay` 插槽提供）                                                                            |
| getTooltipContainer | `(node: HTMLElement) => HTMLElement`           | `undefined`    | 弹层挂载容器                                                                                                                                                             |
| destroyOnHidden     | `boolean`                                      | `undefined`    | 隐藏时销毁弹层                                                                                                                                                           |
| align               | `AlignType`                                    | `{}`           | 对齐配置                                                                                                                                                                 |
| showArrow           | `boolean \| ArrowType`                         | `true`         | 是否显示箭头；`ArrowType = { className?: string; style?: CSSProperties; content?: VueNode }`                                                                             |
| arrowContent        | `VueNode`                                      | `undefined`    | 自定义箭头内容                                                                                                                                                           |
| id                  | `string`                                       | `undefined`    | 弹层 ID（用于 `aria-describedby`）                                                                                                                                       |
| zIndex              | `number`                                       | `undefined`    | 弹层 `z-index`（当前实现未透传，见「与 @v-c 差异」）                                                                                                                     |
| unique              | `boolean`                                      | `undefined`    | 复用背景以衔接过渡（实验性；当前实现未透传，见「与 @v-c 差异」）                                                                                                         |

## Events

| 名称          | 参数                 | 说明         |
| ------------- | -------------------- | ------------ |
| visibleChange | `(visible: boolean)` | 可见状态变化 |

## Slots

| 名称    | 作用域                                                                                     | 说明                                              |
| ------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| default | `{ 'aria-describedby'?: string; trigger: Record<string, any>; setRef: (el: any) => void }` | 触发元素；`trigger` / `setRef` 需展开到触发节点上 |
| overlay | —                                                                                          | 弹层内容（覆盖 `overlay` prop）                   |

## Expose

| 名称          | 类型                  | 说明         |
| ------------- | --------------------- | ------------ |
| nativeElement | `Ref<HTMLElement>`    | 触发元素 DOM |
| popupElement  | `Ref<HTMLDivElement>` | 弹层 DOM     |
| forceAlign    | `() => void`          | 强制重新对齐 |

## 与 @v-c 差异

| @v-c (vdom)                                                                                      | vapor SFC                                                  |
| ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| `onVisibleChange` prop                                                                           | `@visibleChange` 事件                                      |
| `overlay` prop（函数或 VueNode）                                                                 | `overlay` prop（默认内容）+ `#overlay` slot（优先）        |
| 触发方式默认 `['hover', 'focus']`                                                                | 触发方式默认 `['hover']`                                   |
| 默认插槽作用域 `{ open }`                                                                        | 默认插槽作用域 `{ 'aria-describedby', trigger, setRef }`   |
| `forceRender` / `fresh` / `unique` / `zIndex` / `popupVisible` 经 `restProps` 透传给内层 Trigger | 声明于 `TooltipProps` 但未透传给内层 Trigger（无实际效果） |

> 注：`prefixCls`、`trigger`、`placement`、`visible`、`defaultVisible`、`align`、`showArrow`、`mouseEnterDelay`、`mouseLeaveDelay`、`destroyOnHidden`、`getTooltipContainer`、`classNames`、`styles` 等非 VueNode 类型值仍通过 props 传递。
> `disabled`、`onPopupAlign` 等未在 vapor `TooltipProps` 中声明的 props 会经 attrs 透传给内层 Trigger，行为与 vdom 一致。
> `overlay`、`arrowContent` 为 VueNode 类型，源项目也走 props；vapor 模板中通过 `<slot name="overlay">{{ overlay }}</slot>` 渲染，故 `overlay` 也可由 `#overlay` 插槽提供。
> 事件如果是在 jsx/tsx 中使用，则仍以 `onXxx={xx}` 触发；插槽如果是在 jsx/tsx 中使用，则以 `v-slots={{ slotName: () => <Comp/> }}` 形式使用。
