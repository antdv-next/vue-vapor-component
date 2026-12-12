# Select

基于 Vue 3.6 vapor 模式实现的选择器组件，导出 `Select`（默认）、`BaseSelect`、`Option`、`OptGroup`、`OptionList` 以及相关 hooks / 类型。

| 导出                                                      | 说明                                                        |
| --------------------------------------------------------- | ----------------------------------------------------------- |
| `Select`（默认导出）                                      | 完整选择器，封装选项解析、搜索过滤、多选/标签模式           |
| `BaseSelect`                                              | 无选项状态的下层选择器，`Cascader`、`TreeSelect` 复用该组件 |
| `OptGroup` / `Option`                                     | 占位子组件（模板内仅渲染默认插槽）                          |
| `OptionList`                                              | 下拉选项列表，包含虚拟滚动与键盘导航                        |
| `useBaseProps` / `useSelectContext` / `useSelectProvider` | 组件内部上下文 hooks                                        |

## Select Props

### Select 独有 Props

| 名称                     | 类型                                                                    | 默认值                            | 说明                                                                                                                                |
| ------------------------ | ----------------------------------------------------------------------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| prefixCls                | `string`                                                                | `'vc-select'`                     | 样式类前缀                                                                                                                          |
| id                       | `string`                                                                | —                                 | 组件 id，未传时自动生成                                                                                                             |
| backfill                 | `boolean`                                                               | —                                 | combobox 模式下键盘高亮项是否回填输入框                                                                                             |
| fieldNames               | `FieldNames`                                                            | —                                 | 选项字段映射 `{ value?, label?, groupLabel?, options? }`                                                                            |
| showSearch               | `boolean \| SearchConfig`                                               | —                                 | 是否可搜索；对象形式可配置 `searchValue` / `filterOption` / `filterSort` / `optionFilterProp` / `onSearch` / `autoClearSearchValue` |
| optionLabelProp          | `string`                                                                | —                                 | 选中后回显使用的选项字段                                                                                                            |
| options                  | `DefaultOptionType[]`                                                   | —                                 | 选项数据，支持分组（`children` / `options`）                                                                                        |
| optionRender             | `(oriOption: FlattenOptionData, info: { index: number }) => any`        | —                                 | 自定义选项渲染                                                                                                                      |
| defaultActiveFirstOption | `boolean`                                                               | `mode !== 'combobox'`             | 是否默认高亮第一个选项                                                                                                              |
| virtual                  | `boolean`                                                               | `popupMatchSelectWidth !== false` | 是否启用虚拟滚动                                                                                                                    |
| direction                | `'ltr' \| 'rtl'`                                                        | —                                 | 弹出层滚动方向                                                                                                                      |
| listHeight               | `number`                                                                | `200`                             | 下拉列表高度                                                                                                                        |
| listItemHeight           | `number`                                                                | `20`                              | 下拉列表项高度                                                                                                                      |
| labelRender              | `(props: LabelInValueType) => any`                                      | —                                 | 自定义选中项标签渲染                                                                                                                |
| menuItemSelectedIcon     | `RenderNode`                                                            | —                                 | 已选中项图标（`VueNode \| (props: any) => VueNode`，可接受 string \| number \| VNode \| () => VNode）                               |
| mode                     | `'combobox' \| 'multiple' \| 'tags'`                                    | —                                 | 选择模式，不传为单选                                                                                                                |
| labelInValue             | `boolean`                                                               | —                                 | `value`/事件参数是否使用 `{ label, value }` 形式                                                                                    |
| value                    | `any \| null`                                                           | —                                 | 受控值                                                                                                                              |
| defaultValue             | `any \| null`                                                           | —                                 | 非受控初始值                                                                                                                        |
| maxCount                 | `number`                                                                | —                                 | 多选/标签模式最大可选数量                                                                                                           |
| classNames               | `Partial<Record<SemanticName, string>>`                                 | —                                 | 语义化类名                                                                                                                          |
| styles                   | `Partial<Record<SemanticName, CSSProperties>>`                          | —                                 | 语义化样式                                                                                                                          |
| filterOption             | `FilterFunc \| false`                                                   | `true`                            | 选项过滤函数；`false` 表示关闭                                                                                                      |
| searchValue              | `string`                                                                | —                                 | 受控搜索值                                                                                                                          |
| autoClearSearchValue     | `boolean`                                                               | `true`                            | 多选选中后是否清空搜索值                                                                                                            |
| optionFilterProp         | `string`                                                                | —                                 | 过滤时读取的选项字段，默认 `'value'`                                                                                                |
| filterSort               | `(optionA: any, optionB: any, info: { searchValue: string }) => number` | —                                 | 搜索结果的排序函数                                                                                                                  |
| onSearch                 | `(value: string) => void`                                               | —                                 | 搜索回调（等价于 `showSearch.onSearch`）                                                                                            |

> `SemanticName` = `'prefix' | 'suffix' | 'input' | 'clear' | 'placeholder' | 'content' | 'item' | 'itemContent' | 'itemRemove'`。
> 运行时 `OptionList` 还读取 `classNames.popup.list` / `styles.popup.list` 与 `classNames.popup.listItem` / `styles.popup.listItem`（未包含在上述类型联合中）。

`DefaultOptionType` 字段：

| 字段           | 类型                                    | 说明           |
| -------------- | --------------------------------------- | -------------- |
| label          | `VueNode`                               | 选项显示内容   |
| value          | `string \| number \| null`              | 选项值         |
| children       | `Omit<DefaultOptionType, 'children'>[]` | 分组子选项     |
| disabled       | `boolean`                               | 是否禁用       |
| className      | `string`                                | 选项类名       |
| title          | `string`                                | 选项提示文本   |
| [name: string] | `any`                                   | 其余自定义字段 |

### 继承自 BaseSelect 的公共 Props

`SelectProps` 继承 `BaseSelectPublicShared`，以下 props 同样可用于 `Select`：

| 名称                  | 类型                                                       | 默认值         | 说明                                             |
| --------------------- | ---------------------------------------------------------- | -------------- | ------------------------------------------------ |
| className             | `string`                                                   | —              | 根节点类名                                       |
| style                 | `CSSProperties`                                            | —              | 根节点样式                                       |
| tagRender             | `(props: CustomTagProps) => any`                           | —              | 自定义多选标签渲染                               |
| autoFocus             | `boolean`                                                  | —              | 是否自动聚焦                                     |
| placeholder           | `VueNode`                                                  | —              | 占位内容                                         |
| title                 | `string`                                                   | —              | 原生 title                                       |
| tabIndex              | `number`                                                   | —              | 键盘导航序号                                     |
| notFoundContent       | `VueNode`                                                  | `'Not Found'`  | 空数据内容                                       |
| maxLength             | `number`                                                   | —              | 输入框最大长度                                   |
| showScrollBar         | `boolean \| 'optional'`                                    | `'optional'`   | 是否显示滚动条                                   |
| choiceTransitionName  | `string`                                                   | —              | 多选标签动画类名                                 |
| disabled              | `boolean`                                                  | —              | 是否禁用                                         |
| loading               | `boolean`                                                  | —              | 是否加载中                                       |
| open                  | `boolean`                                                  | —              | 受控展开状态                                     |
| defaultOpen           | `boolean`                                                  | `false`        | 非受控初始展开状态                               |
| onPopupVisibleChange  | `(open: boolean) => void`                                  | —              | 展开状态变化回调                                 |
| getInputElement       | `() => any`                                                | —              | 自定义输入框元素                                 |
| getRawInputElement    | `() => any`                                                | —              | 自定义根输入元素                                 |
| maxTagTextLength      | `number`                                                   | —              | 标签文本最大长度                                 |
| maxTagCount           | `number \| 'responsive'`                                   | —              | 最多显示标签数量                                 |
| maxTagPlaceholder     | `VueNode \| ((omittedValues: DisplayValueType[]) => any)`  | —              | 省略标签的占位内容                               |
| tokenSeparators       | `string[] \| ((input: string) => string[])`                | —              | 分词分隔符                                       |
| allowClear            | `boolean \| { clearIcon?: VueNode; label?: string }`       | —              | 是否允许清除                                     |
| prefix                | `VueNode`                                                  | —              | 前缀内容                                         |
| suffixIcon            | `RenderNode`                                               | —              | 后缀图标（`VueNode \| (props: any) => VueNode`） |
| suffix                | `RenderNode`                                               | —              | 后缀内容                                         |
| clearIcon             | `VueNode`                                                  | —              | 清除图标                                         |
| removeIcon            | `RenderNode`                                               | —              | 标签删除图标                                     |
| animation             | `string`                                                   | —              | 弹出动画名                                       |
| transitionName        | `string`                                                   | —              | 过渡动画类名                                     |
| popupStyle            | `CSSProperties`                                            | —              | 弹出层样式                                       |
| popupClassName        | `string`                                                   | —              | 弹出层类名                                       |
| popupMatchSelectWidth | `boolean \| number`                                        | `true`         | 弹出层宽度是否与选择器一致（数字为最小宽度）     |
| popupRender           | `(menu: any) => any`                                       | —              | 自定义弹出层渲染                                 |
| popupAlign            | `AlignType`                                                | —              | 弹出层对齐配置                                   |
| placement             | `'bottomLeft' \| 'bottomRight' \| 'topLeft' \| 'topRight'` | `'bottomLeft'` | 弹出层位置                                       |
| builtinPlacements     | `BuildInPlacements`                                        | 内置四个方向   | 内置弹出位置配置                                 |
| getPopupContainer     | `(element: HTMLElement) => HTMLElement`                    | —              | 弹出层挂载容器                                   |
| showAction            | `('focus' \| 'click')[]`                                   | `[]`           | 触发展开的行为                                   |
| onBlur                | `(event: FocusEvent) => void`                              | —              | 失焦回调                                         |
| onFocus               | `(event: FocusEvent) => void`                              | —              | 聚焦回调                                         |
| onKeyUp               | `(event: KeyboardEvent) => void`                           | —              | 键盘抬起回调                                     |
| onKeyDown             | `(event: KeyboardEvent) => void`                           | —              | 键盘按下回调                                     |
| onMouseDown           | `(event: MouseEvent) => void`                              | —              | 鼠标按下回调                                     |
| onPopupScroll         | `(e: Event) => void`                                       | —              | 弹出层滚动回调                                   |
| onInputKeyDown        | `(event: KeyboardEvent) => void`                           | —              | 输入框键盘按下回调                               |
| onMouseEnter          | `(event: MouseEvent) => void`                              | —              | 鼠标移入回调                                     |
| onMouseLeave          | `(event: MouseEvent) => void`                              | —              | 鼠标移出回调                                     |
| onClick               | `(event: MouseEvent) => void`                              | —              | 点击回调                                         |
| components            | `{ root?: VueNode; input?: VueNode }`                      | —              | 自定义内部组件                                   |

## Select Events

| 名称         | 参数                        | 说明                                                             |
| ------------ | --------------------------- | ---------------------------------------------------------------- |
| update:value | `(value: any)`              | 值变化，用于 `v-model:value`                                     |
| change       | `(value: any, option: any)` | 选中值变化；多选时为数组，`labelInValue` 时为 `{ label, value }` |
| select       | `(value: any, option: any)` | 选中某一项                                                       |
| deselect     | `(value: any, option: any)` | 取消选中某一项                                                   |
| focus        | `(event: FocusEvent)`       | 聚焦                                                             |
| blur         | `(event: FocusEvent)`       | 失焦                                                             |

> `BaseSelect` 的事件（`search`、`clear`、`popup-visible-change` 等）可通过透传的 `onXxx` 在 `Select` 上监听，详见下文 BaseSelect 章节。

## Select Expose

| 名称     | 类型                                    | 说明                 |
| -------- | --------------------------------------- | -------------------- |
| focus    | `(options?: FocusOptions) => void`      | 聚焦输入框           |
| blur     | `() => void`                            | 失焦输入框           |
| scrollTo | `(arg: number \| ScrollConfig) => void` | 滚动下拉列表到指定项 |

## Select Slots

| 名称       | 作用域                  | 说明                                                                                   |
| ---------- | ----------------------- | -------------------------------------------------------------------------------------- |
| default    | —                       | 触发器内容，经 `BaseSelect` → `SelectInput` 落到输入框根节点末尾                       |
| optionList | `{ ref: (el) => void }` | 自定义下拉内容，默认渲染 `OptionList`；`ref` 需绑定到自定义列表以实现键盘导航/滚动定位 |
| prefix     | —                       | 前缀内容（输入框前 affix），经 `SelectInput` 渲染                                      |
| suffix     | —                       | 后缀内容（加载/箭头图标旁 affix），经 `SelectInput` 渲染                               |

> 四个插槽均从 `Select` 转发到 `BaseSelect`（模板内逐个 `<template #[name]>` 转发，等价于 @v-c 的 `v-slots={slots}` 整体透传）。对应 `SelectSlots` 类型（`index.ts` 已导出）；`BaseSelect` 侧为 `BaseSelectSlots`（同名插槽）。JSX/TSX 中插槽以 `v-slots={{ slotName: () => ... }}` 传入。

## 与 @v-c 差异

| @v-c (vdom)                                   | vapor SFC                                                                                                                                 |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `onChange(value, option)` prop                | `@change` 事件                                                                                                                            |
| `onSelect` / `onDeselect` props               | `@select` / `@deselect` 事件                                                                                                              |
| `onUpdate:value` prop                         | `@update:value` 事件（`v-model:value`）                                                                                                   |
| `onFocus` / `onBlur` props                    | `@focus` / `@blur` 事件（内部转发给 BaseSelect）                                                                                          |
| `onSearch` prop                               | 保留为 prop，同时支持 `@search` 事件                                                                                                      |
| `children` / `<Option>` / `<OptGroup>` 子元素 | 不再解析默认插槽子元素，仅支持 `options` prop                                                                                             |
| `onClear` / `onPopupVisibleChange` props      | `@clear` / `@popup-visible-change` 事件（BaseSelect）                                                                                     |
| `optionFilterProp: string \| string[]`        | `optionFilterProp: string`                                                                                                                |
| `<Select>` 上直接传插槽（`v-slots`）          | 已补全转发：`#default` / `#optionList` / `#prefix` / `#suffix` 逐个转发到 `BaseSelect`；插槽类型 `SelectSlots` / `BaseSelectSlots` 已导出 |

> 注：`placeholder`、`notFoundContent`、`prefix`、`clearIcon`、`suffix`、`suffixIcon`、`menuItemSelectedIcon`、`maxTagPlaceholder`、`allowClear.clearIcon` 等 VueNode 类型仍通过 props 传递。
> `optionRender`、`labelRender`、`tagRender`、`filterOption`、`filterSort` 等函数类型仍作为 props 传入。
> 在 JSX/TSX 中使用时，事件仍写 `onXxx={fn}`，插槽以 `v-slots={{ slotName: () => ... }}` 形式传入。

---

## BaseSelect（子组件）

`BaseSelect` 负责输入框、弹出层、清空、标签展示等基础能力，不含选项数据与过滤逻辑。`Cascader` / `TreeSelect` 通过它复用选择器外壳。

### Props

| 名称                  | 类型                                                                                         | 默认值         | 说明                 |
| --------------------- | -------------------------------------------------------------------------------------------- | -------------- | -------------------- |
| className             | `string`                                                                                     | —              | 根节点类名           |
| style                 | `CSSProperties`                                                                              | —              | 根节点样式           |
| classNames            | `Partial<Record<SemanticName, string>>`                                                      | —              | 语义化类名           |
| styles                | `Partial<Record<SemanticName, CSSProperties>>`                                               | —              | 语义化样式           |
| showSearch            | `boolean`                                                                                    | —              | 是否可搜索           |
| tagRender             | `(props: CustomTagProps) => any`                                                             | —              | 自定义多选标签       |
| direction             | `'ltr' \| 'rtl'`                                                                             | —              | 滚动方向             |
| autoFocus             | `boolean`                                                                                    | —              | 是否自动聚焦         |
| placeholder           | `VueNode`                                                                                    | —              | 占位内容             |
| maxCount              | `number`                                                                                     | —              | 最大可选数量         |
| title                 | `string`                                                                                     | —              | 原生 title           |
| tabIndex              | `number`                                                                                     | —              | 键盘导航序号         |
| notFoundContent       | `VueNode`                                                                                    | `'Not Found'`  | 空数据内容           |
| onClear               | `() => void`                                                                                 | —              | 清空回调             |
| maxLength             | `number`                                                                                     | —              | 输入框最大长度       |
| showScrollBar         | `boolean \| 'optional'`                                                                      | `'optional'`   | 是否显示滚动条       |
| choiceTransitionName  | `string`                                                                                     | —              | 多选标签动画类名     |
| mode                  | `'combobox' \| 'multiple' \| 'tags'`                                                         | —              | 选择模式             |
| disabled              | `boolean`                                                                                    | —              | 是否禁用             |
| loading               | `boolean`                                                                                    | —              | 是否加载中           |
| open                  | `boolean`                                                                                    | —              | 受控展开状态         |
| defaultOpen           | `boolean`                                                                                    | `false`        | 非受控初始展开状态   |
| onPopupVisibleChange  | `(open: boolean) => void`                                                                    | —              | 展开状态变化回调     |
| getInputElement       | `() => any`                                                                                  | —              | 自定义输入框元素     |
| getRawInputElement    | `() => any`                                                                                  | —              | 自定义根输入元素     |
| maxTagTextLength      | `number`                                                                                     | —              | 标签文本最大长度     |
| maxTagCount           | `number \| 'responsive'`                                                                     | —              | 最多显示标签数量     |
| maxTagPlaceholder     | `VueNode \| ((omittedValues: DisplayValueType[]) => any)`                                    | —              | 省略标签占位         |
| tokenSeparators       | `string[] \| ((input: string) => string[])`                                                  | —              | 分词分隔符           |
| allowClear            | `boolean \| { clearIcon?: VueNode; label?: string }`                                         | —              | 是否允许清除         |
| prefix                | `VueNode`                                                                                    | —              | 前缀内容             |
| suffixIcon            | `RenderNode`                                                                                 | —              | 后缀图标             |
| suffix                | `RenderNode`                                                                                 | —              | 后缀内容             |
| clearIcon             | `VueNode`                                                                                    | —              | 清除图标             |
| removeIcon            | `RenderNode`                                                                                 | —              | 标签删除图标         |
| animation             | `string`                                                                                     | —              | 弹出动画名           |
| transitionName        | `string`                                                                                     | —              | 过渡动画类名         |
| popupStyle            | `CSSProperties`                                                                              | —              | 弹出层样式           |
| popupClassName        | `string`                                                                                     | —              | 弹出层类名           |
| popupMatchSelectWidth | `boolean \| number`                                                                          | —              | 弹出层宽度匹配选择器 |
| popupRender           | `(menu: any) => any`                                                                         | —              | 自定义弹出层渲染     |
| popupAlign            | `AlignType`                                                                                  | —              | 弹出层对齐配置       |
| placement             | `Placement`                                                                                  | `'bottomLeft'` | 弹出层位置           |
| builtinPlacements     | `BuildInPlacements`                                                                          | 内置四个方向   | 内置位置配置         |
| getPopupContainer     | `(element: HTMLElement) => HTMLElement`                                                      | —              | 弹出层容器           |
| showAction            | `('focus' \| 'click')[]`                                                                     | `[]`           | 触发展开的行为       |
| onBlur                | `(event: FocusEvent) => void`                                                                | —              | 失焦回调             |
| onFocus               | `(event: FocusEvent) => void`                                                                | —              | 聚焦回调             |
| onSearch              | `(searchText: string, info: { source: 'typing' \| 'effect' \| 'submit' \| 'blur' }) => void` | —              | 搜索回调             |
| onKeyUp               | `(event: KeyboardEvent) => void`                                                             | —              | 键盘抬起回调         |
| onKeyDown             | `(event: KeyboardEvent) => void`                                                             | —              | 键盘按下回调         |
| onMouseDown           | `(event: MouseEvent) => void`                                                                | —              | 鼠标按下回调         |
| onPopupScroll         | `(e: Event) => void`                                                                         | —              | 弹出层滚动回调       |
| onInputKeyDown        | `(event: KeyboardEvent) => void`                                                             | —              | 输入框键盘按下回调   |
| onMouseEnter          | `(event: MouseEvent) => void`                                                                | —              | 鼠标移入回调         |
| onMouseLeave          | `(event: MouseEvent) => void`                                                                | —              | 鼠标移出回调         |
| onClick               | `(event: MouseEvent) => void`                                                                | —              | 点击回调             |
| components            | `{ root?: VueNode; input?: VueNode }`                                                        | —              | 自定义内部组件       |

### Events

| 名称                  | 参数                                                                                 | 说明                                      |
| --------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------- |
| display-values-change | `(values: any[], info: { type: string; values: any[] })`                             | 已展示值变化（值为 `DisplayValueType[]`） |
| search                | `(searchText: string, info: { source: 'typing' \| 'effect' \| 'submit' \| 'blur' })` | 搜索文本变化                              |
| search-split          | `(words: string[])`                                                                  | 按 `tokenSeparators` 拆分出词             |
| focus                 | `(event: FocusEvent)`                                                                | 聚焦                                      |
| blur                  | `(event: FocusEvent)`                                                                | 失焦                                      |
| keydown               | `(event: KeyboardEvent)`                                                             | 键盘按下                                  |
| keyup                 | `(event: KeyboardEvent)`                                                             | 键盘抬起                                  |
| mousedown             | `(event: MouseEvent)`                                                                | 鼠标按下                                  |
| clear                 | `()`                                                                                 | 点击清除                                  |
| popup-visible-change  | `(open: boolean)`                                                                    | 弹出层显示状态变化                        |
| active-value-change   | `(value: string \| null)`                                                            | 高亮项变化                                |

### Slots

| 名称       | 作用域                  | 说明                                                            |
| ---------- | ----------------------- | --------------------------------------------------------------- |
| default    | —                       | 触发器内容，经 `SelectInput` 落到输入框根节点末尾               |
| optionList | `{ ref: (el) => void }` | 自定义下拉内容，默认渲染 `OptionList`；`ref` 需绑定到自定义列表 |
| prefix     | —                       | 前缀内容，经 `SelectInput` 渲染                                 |
| suffix     | —                       | 后缀内容，经 `SelectInput` 渲染                                 |

> 对应 `BaseSelectSlots` 类型（`index.ts` 已导出）。`Select` 会把这四个插槽原样转发到 `BaseSelect`。

### Expose

| 名称          | 类型                                    | 说明         |
| ------------- | --------------------------------------- | ------------ |
| focus         | `(options?: FocusOptions) => void`      | 聚焦输入框   |
| blur          | `() => void`                            | 失焦输入框   |
| scrollTo      | `(arg: number \| ScrollConfig) => void` | 滚动选项列表 |
| nativeElement | `ComputedRef<HTMLElement \| undefined>` | 根 DOM 引用  |

---

## OptGroup / Option（子组件）

`OptGroup` 与 `Option` 目前仅作为占位组件，模板直接渲染默认插槽；`Select` 不会解析子元素选项，选项数据请通过 `options` prop 传入。

### Option Props

| 名称           | 类型                                    | 默认值 | 说明           |
| -------------- | --------------------------------------- | ------ | -------------- |
| label          | `VueNode`                               | —      | 选项显示内容   |
| value          | `string \| number \| null`              | —      | 选项值         |
| children       | `Omit<DefaultOptionType, 'children'>[]` | —      | 分组子选项     |
| disabled       | `boolean`                               | —      | 是否禁用       |
| className      | `string`                                | —      | 选项类名       |
| title          | `string`                                | —      | 提示文本       |
| [name: string] | `any`                                   | —      | 其余自定义字段 |

### Slots

| 名称    | 作用域 | 说明   |
| ------- | ------ | ------ |
| default | —      | 子内容 |

---

## OptionList（子组件）

下拉选项列表，使用 `@vapor-component/virtual-list` 渲染，负责键盘导航（上下键、Enter/Tab、Esc）、高亮与滚动定位；通过 `SelectContextKey` 读取选项、当前值、过滤结果与语义化类名。

### Expose

| 名称      | 类型                                     | 说明         |
| --------- | ---------------------------------------- | ------------ |
| onKeyDown | `(event: KeyboardEvent) => void`         | 处理键盘按下 |
| onKeyUp   | `(event: KeyboardEvent) => void`         | 处理键盘抬起 |
| scrollTo  | `(args: number \| ScrollConfig) => void` | 滚动到指定项 |
