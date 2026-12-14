# Tour

漫游式引导。通过 `steps` 配置数组逐步指向目标元素，自动定位气泡、绘制镂空遮罩，并提供键盘导航与默认面板（Prev / Next / Finish）。

## Props

| 名称                  | 类型                                                                                                                      | 默认值      | 说明                                                                                                                         |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| steps                 | `TourStepInfo[]`                                                                                                          | `[]`        | 步骤配置数组，见下方 [TourStepInfo](#tourstepinfo)                                                                           |
| open                  | `boolean`                                                                                                                 | `undefined` | 是否显示；受控模式                                                                                                           |
| defaultOpen           | `boolean`                                                                                                                 | `undefined` | 默认是否显示；非受控模式                                                                                                     |
| current               | `number`                                                                                                                  | `undefined` | 当前步骤索引；受控模式                                                                                                       |
| defaultCurrent        | `number`                                                                                                                  | `0`         | 默认步骤索引                                                                                                                 |
| prefixCls             | `string`                                                                                                                  | `'vc-tour'` | 样式类前缀                                                                                                                   |
| className             | `string`                                                                                                                  | `undefined` | 自定义类名，合入目标占位元素                                                                                                 |
| style                 | `CSSProperties`                                                                                                           | `undefined` | 自定义样式，合入目标占位元素                                                                                                 |
| rootClassName         | `string`                                                                                                                  | `undefined` | 根节点额外类名，同时作用于遮罩与气泡                                                                                         |
| classNames            | `Partial<Record<SemanticName, string>>`                                                                                   | `undefined` | 语义化类名，`SemanticName = 'section' \| 'footer' \| 'actions' \| 'header' \| 'title' \| 'description' \| 'mask' \| 'close'` |
| styles                | `Partial<Record<SemanticName, CSSProperties>>`                                                                            | `undefined` | 语义化样式，`SemanticName` 同上；`mask` 会与步骤级 `mask.style` 合并                                                         |
| closeIcon             | `VueNode`                                                                                                                 | `undefined` | 关闭图标（可接受 string \| number \| VNode \| () => VNode），默认 `×`                                                        |
| closable              | `boolean \| ({ closeIcon?: VueNode } & HTMLAriaDataAttributes)`                                                           | `undefined` | 是否显示关闭按钮；根级默认开启，步骤级 `closable` 优先                                                                       |
| mask                  | `boolean \| { style?: CSSProperties; color?: string }`                                                                    | `undefined` | 遮罩配置；未设置时默认 `true`。`color` 为遮罩填充色，默认 `rgba(0,0,0,0.5)`                                                  |
| arrow                 | `boolean \| { pointAtCenter: boolean }`                                                                                   | `undefined` | 是否显示气泡箭头，`pointAtCenter` 为箭头是否指向目标中心；无目标元素时强制 `false`                                           |
| placement             | `PlacementType`                                                                                                           | `undefined` | 气泡位置；未设置时按目标元素自动计算（无目标为 `'center'`，否则 `'bottom'`）                                                 |
| gap                   | `Gap`                                                                                                                     | `undefined` | 遮罩相对目标的间距，`Gap = { offset?: number \| [number, number]; radius?: number }`                                         |
| animated              | `boolean \| { placeholder: boolean }`                                                                                     | `undefined` | 遮罩镂空过渡动画                                                                                                             |
| scrollIntoViewOptions | `boolean \| ScrollIntoViewOptions`                                                                                        | `undefined` | 目标不可见时的滚动参数，默认 `{ block: 'center', inline: 'center' }`                                                         |
| zIndex                | `number`                                                                                                                  | `1001`      | 气泡层级，遮罩为 `zIndex - 1`                                                                                                |
| getPopupContainer     | `((node: HTMLElement) => HTMLElement) \| false`                                                                           | `undefined` | 自定义挂载容器；默认挂载到 `document.body`，传 `false` 为 inline 模式（绝对定位、不锁滚动）                                  |
| builtinPlacements     | `TriggerProps['builtinPlacements'] \| ((config?: { arrowPointAtCenter?: boolean }) => TriggerProps['builtinPlacements'])` | `undefined` | 自定义内置定位配置，缺省使用 `getPlacements(arrowPointAtCenter)`                                                             |
| disabledInteraction   | `boolean`                                                                                                                 | `undefined` | 禁用遮罩镂空区域的交互（遮罩重新捕获点击）                                                                                   |
| keyboard              | `boolean`                                                                                                                 | `undefined` | 是否启用键盘导航（← 上一步 / → 下一步 / Esc 关闭），默认 `true`                                                              |

### TourStepInfo

`steps` 数组元素类型，描述单个步骤。

| 名称                  | 类型                                                                                                       | 说明                                         |
| --------------------- | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| title                 | `VueNode`                                                                                                  | 步骤标题                                     |
| description           | `VueNode`                                                                                                  | 步骤描述                                     |
| target                | `Ref<HTMLElement \| null \| undefined> \| HTMLElement \| null \| (() => HTMLElement \| null \| undefined)` | 目标元素，支持 DOM、ref 或 getter            |
| placement             | `PlacementType`                                                                                            | 该步骤的气泡位置，优先级高于根级 `placement` |
| className             | `string`                                                                                                   | 该步骤气泡额外类名                           |
| style                 | `CSSProperties`                                                                                            | 该步骤气泡样式                               |
| mask                  | `boolean \| { style?: CSSProperties; color?: string }`                                                     | 该步骤的遮罩配置                             |
| arrow                 | `boolean \| { pointAtCenter: boolean }`                                                                    | 该步骤的箭头配置                             |
| scrollIntoViewOptions | `boolean \| ScrollIntoViewOptions`                                                                         | 该步骤的滚动参数                             |
| closeIcon             | `VueNode`                                                                                                  | 该步骤的关闭图标                             |
| closable              | `boolean \| ({ closeIcon?: VueNode } & HTMLAriaDataAttributes)`                                            | 该步骤是否显示关闭按钮                       |

## Events

| 名称   | 参数                | 说明                                         |
| ------ | ------------------- | -------------------------------------------- |
| change | `(current: number)` | 步骤切换时触发（Next / Prev / ← / →）        |
| close  | `(current: number)` | 关闭时触发（关闭按钮 / Esc / 受控 `open`）   |
| finish | —                   | 最后一步点击 Finish 时触发（先触发 `close`） |

## Slots

vapor 版本把 `title` / `description` / `closeIcon` 这类 VueNode 渲染位全部下沉为 `Tour` 根组件上的插槽，可从最外层自定义；步骤数组中的同名 prop 作为插槽的**回退内容**。

| 名称        | 作用域               | 说明                                                                                                             |
| ----------- | -------------------- | ---------------------------------------------------------------------------------------------------------------- |
| title       | `TourNodeSlotProps`  | 自定义当前步骤标题，替代 `steps[i].title`；未提供时渲染 `title` prop                                             |
| description | `TourNodeSlotProps`  | 自定义当前步骤描述，替代 `steps[i].description`；`slot` 或 `description` prop 任一存在即渲染 `-description` 节点 |
| closeIcon   | `TourNodeSlotProps`  | 自定义关闭按钮图标，替代 `steps[i].closeIcon` / `closeIcon` prop；都未提供时渲染默认 `×`                         |
| actions     | `TourPanelSlotProps` | 自定义底部操作区，替代默认 Prev / Next / Finish 按钮；作用域内含 `onPrev` / `onNext` / `onFinish` / `onClose`    |
| panel       | `TourPanelSlotProps` | 自定义整个面板，提供后完全取代内部 `DefaultPanel`（此时 `title` / `description` / `actions` 插槽不再生效）       |

```vue
<Tour :open="open" :steps="steps">
  <template #title="{ title, current, total }">
    <b>{{ current + 1 }}/{{ total }} · {{ title }}</b>
  </template>
  <template #description="{ description }">
    <p class="desc">{{ description }}</p>
  </template>
  <template #closeIcon>✕</template>
  <template #actions="{ onPrev, onNext, onFinish, current, total }">
    <button v-if="current > 0" @click="onPrev">上一步</button>
    <button v-if="current < total - 1" @click="onNext">下一步</button>
    <button v-else @click="onFinish">完成</button>
  </template>
</Tour>
```

插槽类型：`TourSlots`，作用域类型 `TourNodeSlotProps` / `TourPanelSlotProps`（均从 `@vapor-component/tour` 导出）。

## Expose

| 名称          | 类型                                    | 说明                  |
| ------------- | --------------------------------------- | --------------------- |
| nativeElement | `ComputedRef<HTMLElement \| undefined>` | 目标占位元素 DOM 引用 |
| popupElement  | `ComputedRef<HTMLElement \| undefined>` | 气泡 DOM 引用         |
| forceAlign    | `() => void`                            | 手动触发气泡重新对齐  |

## 具名导出

| 名称          | 类型                                                  | 说明                                         |
| ------------- | ----------------------------------------------------- | -------------------------------------------- |
| DefaultPanel  | `Component`                                           | 默认面板组件，可在 `#panel` 插槽中复用       |
| getPlacements | `(arrowPointAtCenter?: boolean) => BuildInPlacements` | 生成默认定位配置                             |
| placements    | `BuildInPlacements`                                   | 默认定位配置（`arrowPointAtCenter = false`） |

## DefaultPanel（内部面板）

由 `Tour` 在未提供 `#panel` 插槽时渲染，也可具名导入后自行组合（例如在 `#panel` 槽内复用并覆写局部）。

### Props

| 名称        | 类型                                           | 默认值      | 说明                                                    |
| ----------- | ---------------------------------------------- | ----------- | ------------------------------------------------------- |
| prefixCls   | `string`                                       | `'vc-tour'` | 样式类前缀                                              |
| current     | `number`                                       | `0`         | 当前步骤索引，用于高亮 sliders 与切换按钮               |
| total       | `number`                                       | `1`         | 步骤总数；`total <= 1` 时不渲染 sliders                 |
| title       | `VueNode`                                      | `undefined` | 标题（可接受 string \| number \| VNode \| () => VNode） |
| description | `VueNode`                                      | `undefined` | 描述，为空时不渲染 `-description` 节点                  |
| closable    | `ClosableConfig \| null`                       | `null`      | 关闭按钮配置，为 `null` 时不渲染关闭按钮                |
| closeIcon   | `VueNode`                                      | `undefined` | 关闭图标                                                |
| classNames  | `Partial<Record<SemanticName, string>>`        | `undefined` | 语义化类名                                              |
| styles      | `Partial<Record<SemanticName, CSSProperties>>` | `undefined` | 语义化样式                                              |

### Events

| 名称   | 参数 | 说明                         |
| ------ | ---- | ---------------------------- |
| close  | —    | 点击关闭按钮                 |
| prev   | —    | 点击 Prev（`current !== 0`） |
| next   | —    | 点击 Next（非最后一步）      |
| finish | —    | 点击 Finish（最后一步）      |

### Slots

以下插槽均可直接从 `Tour` 根组件透传使用（`Tour` 会原样转发作用域）；单独使用 `DefaultPanel` 时也可自行提供。

| 名称        | 作用域               | 说明                                                 |
| ----------- | -------------------- | ---------------------------------------------------- |
| title       | `TourNodeSlotProps`  | 自定义标题；未提供时渲染 `title` prop                |
| description | `TourNodeSlotProps`  | 自定义描述；未提供时渲染 `description` prop          |
| closeIcon   | `TourNodeSlotProps`  | 自定义关闭图标；未提供时渲染 `closeIcon` prop 或 `×` |
| actions     | `TourPanelSlotProps` | 自定义底部操作区；未提供时渲染默认按钮               |

插槽类型：`DefaultPanelSlots`。

## 与 @v-c 差异

| @v-c (vdom)                                                                                   | vapor SFC                                                                                                                                                                             |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `onChange` prop                                                                               | `@change` 事件                                                                                                                                                                        |
| `onClose` prop                                                                                | `@close` 事件                                                                                                                                                                         |
| `onFinish` prop                                                                               | `@finish` 事件                                                                                                                                                                        |
| `renderPanel?: (step: DefaultPanelProps, current: number) => VueNode` prop                    | `#panel` 插槽（作用域为 `TourPanelSlotProps`，类型 `TourSlots`）                                                                                                                      |
| `title` / `description` / `closeIcon` 为 `VueNode` prop（仅能经 `steps` 或根 props 传入节点） | 下沉为 `Tour` 级插槽 `#title` / `#description` / `#closeIcon`，从最外层自定义；步骤 prop 作为插槽回退内容                                                                             |
| 默认 Footer 按钮（Prev / Next / Finish）固定在 `DefaultPanel` 内                              | 新增 `#actions` 插槽，作用域提供 `onPrev` / `onNext` / `onFinish` / `onClose` 与 `current` / `total`                                                                                  |
| 无插槽约定                                                                                    | 新增并导出 `TourSlots` / `TourStepSlots` / `DefaultPanelSlots` / `TourNodeSlotProps` / `TourPanelSlotProps`                                                                           |
| `onPopupAlign` prop（继承自 `TriggerProps`）                                                  | 未暴露（模板中引用了 `onPopupAlign`，但 `TourProps` 不再声明该 prop）                                                                                                                 |
| `getPopupContainer?: TriggerProps['getPopupContainer'] \| false`                              | `getPopupContainer?: ((node: HTMLElement) => HTMLElement) \| false`（与源项目一致，保留 inline 模式）                                                                                 |
| `TourProps` 含 `renderPanel`，渲染时 `{...stepInfo}` 整体展开覆盖                             | 步骤信息按字段显式传入 `TourStep`（`title` / `description` / `closeIcon` / `className` / `style` 等）                                                                                 |
| `TourStep.tsx` 遍历 `toRaw(props)` 渲染，`renderPanel` 优先级高于默认面板                     | `#panel` 插槽存在时优先渲染，否则回退 `DefaultPanel`                                                                                                                                  |
| `DefaultPanel` 通过 `pickAttrs(closable, { aria, data })` 将 ARIA/`data-*` 透传到关闭按钮     | `DefaultPanel` 不再透传关闭按钮的 ARIA/`data-*` 属性                                                                                                                                  |
| `DefaultPanel` 渲染关闭图标 `closable?.closeIcon ?? <span class="...-close-x">&times;</span>` | 关闭按钮改为 `#closeIcon` 插槽，回退顺序：插槽 → `closeIcon` prop → `closable.closeIcon` → `×`                                                                                        |
| `Placeholder.tsx` 独立组件，通过 `domRef` prop + `expose({ getDom, __$el })`                  | `Placeholder.vue` 内部 `useTemplateRef('domNode')` + `expose({ getDom, __$el })`；`Tour` 模板中直接内联占位 `div`（`Placeholder.vue` 未在 `Tour.vue` 使用）                           |
| `useClosable` 返回 `ClosableConfig \| null \| 'empty'`                                        | 相同逻辑，`computed` 返回值类型一致                                                                                                                                                   |
| `mask` 合并：`stepInfo.mask ?? props.mask ?? true`                                            | 使用 `stepInfo.mask !== undefined ? stepInfo.mask : props.mask \|\| true`（vapor 布尔 prop 被强制转为 `false`，无法用 `??` 区分未传）                                                 |
| `Mask` 的 `zIndex` 为 `zIndex`，`showMask` / `fill` 由 `mask.style` / `mask.color` 直接传入   | `Mask` 的 `zIndex` 接收 `zIndex - 1`，`mask.style` 合并进 `styles.mask`、`mask.color` 走 `fill`                                                                                       |
| `TourStep` 无独立类型导出，`DefaultPanelProps` 从 `DefaultPanel.tsx` 导出                     | 额外导出 `DefaultPanel` 组件与 `TourProps` / `TourStepInfo` / `TourStepProps` / `SemanticName` / `ClosableConfig` / `DefaultPanelSlotData` / `PosInfo` / `Gap` / `PlacementType` 类型 |
| index.tsx 仅导出 `Tour` 与少量类型                                                            | 额外导出 `getPlacements`、`placements`，以及插槽类型 `TourSlots` / `TourStepSlots` / `DefaultPanelSlots`                                                                              |

> 注：`open`、`current`、`steps`、`prefixCls`、`mask`、`zIndex`、`gap`、`keyboard` 等非 VueNode 类型的值仍通过 props 传递，不受此差异影响。
> `title` / `description` / `closeIcon` 为 VueNode 类型：vapor 中改为 `Tour` 级插槽（`#title` / `#description` / `#closeIcon`）+ 步骤 prop 回退，细节样式（`classNames.title` 等）仍包裹在插槽外层元素上。
> 事件如果是在 jsx/tsx 中使用，则仍以 `onXxx={xx}` 触发；插槽如果是在 jsx/tsx 中使用，则以 `v-slots={{ slotName: () => <Comp /> }}` 形式使用。
