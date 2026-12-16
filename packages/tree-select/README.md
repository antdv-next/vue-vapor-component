# TreeSelect

基于 Vue 3.6 vapor 模式实现的树形选择器，底层复用 `@vapor-component/select` 的 `BaseSelect` 外壳与 `@vapor-component/tree` 的 `Tree` 组件。默认导出 `TreeSelect`，并静态挂载 `SHOW_ALL` / `SHOW_PARENT` / `SHOW_CHILD` 常量。

| 导出                                              | 说明                                                           |
| ------------------------------------------------- | -------------------------------------------------------------- |
| `TreeSelect`（默认导出）                          | 树形选择器，静态挂载 `SHOW_ALL` / `SHOW_PARENT` / `SHOW_CHILD` |
| `SHOW_ALL` / `SHOW_PARENT` / `SHOW_CHILD`         | 勾选策略常量                                                   |
| `TreeSelectProps` / `SearchConfig`                | 组件 Props 与搜索配置类型                                      |
| `DataNode` / `FieldNames` / `LabeledValueType` 等 | 相关数据结构类型                                               |

## Props

### TreeSelect 独有 Props

| 名称                    | 类型                                                                                        | 默认值                                             | 说明                                                                  |
| ----------------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------- | --------------------------------------------------------------------- |
| prefixCls               | `string`                                                                                    | `'vc-tree-select'`                                 | 样式类前缀                                                            |
| id                      | `string`                                                                                    | `undefined`                                        | 组件 id，未传时自动生成                                               |
| classNames              | `Partial<Record<SemanticName \| BaseSelectSemanticName, string>> & TreeSelectClassNames`    | `undefined`                                        | 语义化类名，其 `popup` 可配置 `item` / `itemTitle`                    |
| styles                  | `Partial<Record<SemanticName \| BaseSelectSemanticName, CSSProperties>> & TreeSelectStyles` | `undefined`                                        | 语义化样式，其 `popup` 可配置 `item` / `itemTitle`                    |
| value                   | `ValueType`                                                                                 | `undefined`                                        | 受控值，支持 `Key \| LabeledValueType \| (Key \| LabeledValueType)[]` |
| defaultValue            | `ValueType`                                                                                 | `undefined`                                        | 非受控初始值                                                          |
| showSearch              | `boolean \| SearchConfig`                                                                   | `undefined`                                        | 是否可搜索；对象形式可配置搜索选项                                    |
| treeNodeLabelProp       | `string`                                                                                    | `undefined`                                        | 选中后回显使用的节点字段                                              |
| fieldNames              | `FieldNames`                                                                                | `undefined`                                        | 数据字段映射 `{ value?, label?, children?, _title? }`                 |
| multiple                | `boolean`                                                                                   | `false`                                            | 是否多选                                                              |
| treeCheckable           | `boolean`                                                                                   | `false`                                            | 是否显示复选框                                                        |
| treeCheckStrictly       | `boolean`                                                                                   | `false`                                            | 勾选是否父子不联动                                                    |
| labelInValue            | `boolean`                                                                                   | `false`                                            | `value` / 事件参数是否使用 `{ label, value }` 形式                    |
| maxCount                | `number`                                                                                    | `undefined`                                        | 多选最大可选数量                                                      |
| showCheckedStrategy     | `CheckedStrategy`                                                                           | `treeCheckable` 时为 `SHOW_CHILD`，否则 `SHOW_ALL` | 勾选值回显策略：`SHOW_ALL \| SHOW_PARENT \| SHOW_CHILD`               |
| treeData                | `OptionType[]`                                                                              | `[]`                                               | 树数据                                                                |
| treeDataSimpleMode      | `boolean \| SimpleModeConfig`                                                               | `undefined`                                        | 扁平数据转树模式                                                      |
| loadData                | `(dataNode: any) => Promise<unknown>`                                                       | `undefined`                                        | 异步加载节点                                                          |
| treeLoadedKeys          | `SafeKey[]`                                                                                 | `undefined`                                        | 已加载节点（受控）                                                    |
| treeDefaultExpandAll    | `boolean`                                                                                   | `false`                                            | 默认展开全部节点                                                      |
| treeExpandedKeys        | `SafeKey[]`                                                                                 | `undefined`                                        | 当前展开节点（受控）                                                  |
| treeDefaultExpandedKeys | `SafeKey[]`                                                                                 | `[]`                                               | 默认展开节点                                                          |
| treeExpandAction        | `ExpandAction`                                                                              | `undefined`                                        | 点击 / 双击展开                                                       |
| virtual                 | `boolean`                                                                                   | `true`                                             | 是否启用虚拟滚动                                                      |
| listHeight              | `number`                                                                                    | `200`                                              | 下拉列表高度                                                          |
| listItemHeight          | `number`                                                                                    | `20`                                               | 下拉列表项高度                                                        |
| listItemScrollOffset    | `number`                                                                                    | `0`                                                | 键盘激活节点滚动偏移                                                  |
| treeTitleRender         | `(node: OptionType) => any`                                                                 | `undefined`                                        | 自定义节点标题渲染                                                    |
| treeLine                | `boolean`                                                                                   | `false`                                            | 是否显示连接线                                                        |
| treeIcon                | `IconType`                                                                                  | `undefined`                                        | 节点图标（可接受 string \| number \| VNode \| () => VNode）           |
| showTreeIcon            | `boolean`                                                                                   | `undefined`                                        | 是否显示节点图标                                                      |
| switcherIcon            | `IconType`                                                                                  | `undefined`                                        | 展开 / 收起图标（可接受 string \| number \| VNode \| () => VNode）    |
| onPopupVisibleChange    | `(open: boolean) => void`                                                                   | `undefined`                                        | 展开状态变化回调                                                      |
| popupMatchSelectWidth   | `boolean \| number`                                                                         | `true`                                             | 弹出层宽度是否与选择器一致（数字为最小宽度）                          |
| onPopupScroll           | `(event: Event) => void`                                                                    | `undefined`                                        | 弹出层滚动回调                                                        |
| onSearch                | `(value: string) => void`                                                                   | `undefined`                                        | 搜索回调（等价于 `showSearch.onSearch`）                              |
| onSelect                | `(value: ValueType, option: OptionType) => void`                                            | `undefined`                                        | 选中某一项回调                                                        |
| onDeselect              | `(value: ValueType, option: OptionType) => void`                                            | `undefined`                                        | 取消选中某一项回调                                                    |
| onTreeExpand            | `(expandedKeys: SafeKey[]) => void`                                                         | `undefined`                                        | 节点展开 / 收起回调                                                   |
| onTreeLoad              | `(loadedKeys: SafeKey[]) => void`                                                           | `undefined`                                        | 异步加载完成回调                                                      |

> `SemanticName` = `'prefix' | 'suffix' | 'input' | 'clear' | 'placeholder' | 'content' | 'item' | 'itemContent' | 'itemRemove'`；
> `BaseSelectSemanticName` 与 `SemanticName` 相同；`TreeSelectClassNames` = `{ popup?: Partial<Record<'item' | 'itemTitle', string>> }`。
>
> `SearchConfig` 字段：`searchValue?`、`onSearch?`、`autoClearSearchValue?`、`filterTreeNode?`（`boolean | ((inputValue: string, treeNode: DataNode) => boolean)`）、`treeNodeFilterProp?`。

`DataNode` 字段：

| 字段            | 类型                                       | 说明             |
| --------------- | ------------------------------------------ | ---------------- |
| key             | `Key`                                      | 节点唯一标识     |
| value           | `Key`                                      | 节点值           |
| title           | `VueNode \| ((data: DataNode) => VueNode)` | 节点标题         |
| children        | `DataNode[]`                               | 子节点           |
| disabled        | `boolean`                                  | 是否禁用         |
| disableCheckbox | `boolean`                                  | 是否禁用勾选框   |
| checkable       | `boolean`                                  | 该节点是否可勾选 |
| selectable      | `boolean`                                  | 该节点是否可选中 |
| isLeaf          | `boolean`                                  | 是否叶子节点     |
| icon            | `any`                                      | 节点图标         |
| switcherIcon    | `any`                                      | 展开 / 收起图标  |
| [key: string]   | `any`                                      | 其余自定义字段   |

### 继承自 BaseSelect 的公共 Props

`TreeSelectProps` 继承 `BaseSelectPublicShared`（省略 `classNames` / `styles` / `mode` / `onSearch` / `onPopupVisibleChange`），以下 props 同样可用：

| 名称                 | 类型                                                      | 默认值         | 说明                                             |
| -------------------- | --------------------------------------------------------- | -------------- | ------------------------------------------------ |
| className            | `string`                                                  | `undefined`    | 根节点类名                                       |
| style                | `CSSProperties`                                           | `undefined`    | 根节点样式                                       |
| tagRender            | `(props: CustomTagProps) => any`                          | `undefined`    | 自定义多选标签渲染                               |
| direction            | `'ltr' \| 'rtl'`                                          | `undefined`    | 文字方向                                         |
| autoFocus            | `boolean`                                                 | `undefined`    | 是否自动聚焦                                     |
| placeholder          | `VueNode`                                                 | `undefined`    | 占位内容                                         |
| title                | `string`                                                  | `undefined`    | 原生 title                                       |
| tabIndex             | `number`                                                  | `undefined`    | 键盘导航序号                                     |
| notFoundContent      | `VueNode`                                                 | `'Not Found'`  | 空数据内容                                       |
| onClear              | `() => void`                                              | `undefined`    | 清空回调                                         |
| maxLength            | `number`                                                  | `undefined`    | 输入框最大长度                                   |
| showScrollBar        | `boolean \| 'optional'`                                   | `'optional'`   | 是否显示滚动条                                   |
| choiceTransitionName | `string`                                                  | `undefined`    | 多选标签动画类名                                 |
| disabled             | `boolean`                                                 | `undefined`    | 是否禁用                                         |
| loading              | `boolean`                                                 | `undefined`    | 是否加载中                                       |
| open                 | `boolean`                                                 | `undefined`    | 受控展开状态                                     |
| defaultOpen          | `boolean`                                                 | `false`        | 非受控初始展开状态                               |
| getInputElement      | `() => any`                                               | `undefined`    | 自定义输入框元素                                 |
| getRawInputElement   | `() => any`                                               | `undefined`    | 自定义根输入元素                                 |
| maxTagTextLength     | `number`                                                  | `undefined`    | 标签文本最大长度                                 |
| maxTagCount          | `number \| 'responsive'`                                  | `undefined`    | 最多显示标签数量                                 |
| maxTagPlaceholder    | `VueNode \| ((omittedValues: DisplayValueType[]) => any)` | `undefined`    | 省略标签的占位内容                               |
| tokenSeparators      | `string[] \| ((input: string) => string[])`               | `undefined`    | 分词分隔符                                       |
| allowClear           | `boolean \| { clearIcon?: VueNode; label?: string }`      | `undefined`    | 是否允许清除                                     |
| prefix               | `VueNode`                                                 | `undefined`    | 前缀内容                                         |
| suffixIcon           | `RenderNode`                                              | `undefined`    | 后缀图标（`VueNode \| (props: any) => VueNode`） |
| suffix               | `RenderNode`                                              | `undefined`    | 后缀内容                                         |
| clearIcon            | `VueNode`                                                 | `undefined`    | 清除图标                                         |
| removeIcon           | `RenderNode`                                              | `undefined`    | 标签删除图标                                     |
| animation            | `string`                                                  | `undefined`    | 弹出动画名                                       |
| transitionName       | `string`                                                  | `undefined`    | 过渡动画类名                                     |
| popupStyle           | `CSSProperties`                                           | `undefined`    | 弹出层样式                                       |
| popupClassName       | `string`                                                  | `undefined`    | 弹出层类名                                       |
| popupRender          | `(menu: any) => any`                                      | `undefined`    | 自定义弹出层渲染                                 |
| popupAlign           | `AlignType`                                               | `undefined`    | 弹出层对齐配置                                   |
| placement            | `Placement`                                               | `'bottomLeft'` | 弹出层位置                                       |
| builtinPlacements    | `BuildInPlacements`                                       | 内置四个方向   | 内置弹出位置配置                                 |
| getPopupContainer    | `(element: HTMLElement) => HTMLElement`                   | `undefined`    | 弹出层挂载容器                                   |
| showAction           | `('focus' \| 'click')[]`                                  | `[]`           | 触发展开的行为                                   |
| onBlur               | `(event: FocusEvent) => void`                             | `undefined`    | 失焦回调                                         |
| onFocus              | `(event: FocusEvent) => void`                             | `undefined`    | 聚焦回调                                         |
| onKeyUp              | `(event: KeyboardEvent) => void`                          | `undefined`    | 键盘抬起回调                                     |
| onKeyDown            | `(event: KeyboardEvent) => void`                          | `undefined`    | 键盘按下回调                                     |
| onMouseDown          | `(event: MouseEvent) => void`                             | `undefined`    | 鼠标按下回调                                     |
| onInputKeyDown       | `(event: KeyboardEvent) => void`                          | `undefined`    | 输入框键盘按下回调                               |
| onMouseEnter         | `(event: MouseEvent) => void`                             | `undefined`    | 鼠标移入回调                                     |
| onMouseLeave         | `(event: MouseEvent) => void`                             | `undefined`    | 鼠标移出回调                                     |
| onClick              | `(event: MouseEvent) => void`                             | `undefined`    | 点击回调                                         |
| components           | `{ root?: VueNode; input?: VueNode }`                     | `undefined`    | 自定义内部组件                                   |

## Events

| 名称         | 参数                                                 | 说明                                                                             |
| ------------ | ---------------------------------------------------- | -------------------------------------------------------------------------------- |
| update:value | `(value: any)`                                       | 值变化，用于 `v-model:value`                                                     |
| change       | `(value: any, labelList: any[] \| null, extra: any)` | 选中值变化；单选时为单个值，多选时为数组，`labelInValue` 时为 `{ label, value }` |

> `select`、`deselect`、`search`、`popup-visible-change`、`tree-expand`、`tree-load`、`popup-scroll` 等事件通过透传的 `onXxx` prop 监听，详见上文 Props 表。

## Slots

| 名称       | 作用域                  | 说明                                                                                   |
| ---------- | ----------------------- | -------------------------------------------------------------------------------------- |
| optionList | `{ ref: (el) => void }` | 自定义下拉内容，默认渲染 `OptionList`；`ref` 需绑定到自定义列表以实现键盘导航/滚动定位 |

> 除 `optionList` 外，`BaseSelect` 的 `default` / `prefix` / `suffix` 插槽未在 `TreeSelect` 模板中显式转发，如需使用请通过 `prefix` / `suffix` 等 props 传入。

## Expose

| 名称     | 类型                 | 说明                 |
| -------- | -------------------- | -------------------- |
| focus    | `() => void`         | 聚焦输入框           |
| blur     | `() => void`         | 失焦输入框           |
| scrollTo | `(arg: any) => void` | 滚动下拉列表到指定项 |

## 与 @v-c 差异

| @v-c (vdom)                                                               | vapor SFC                                                                                                                            |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `TreeNode` 子组件（`TreeSelect.TreeNode`）                                | 已移除，仅支持 `treeData` prop 传入数据                                                                                              |
| 通过 `slots.default` 传入 `<TreeNode>` 解析树数据                         | 仅支持 `treeData` prop，不再解析默认插槽                                                                                             |
| `onChange` prop                                                           | 已移除，改用 `@change` 事件（参数 `(value, labelList, extra)`），同时提供 `@update:value` 事件（`v-model:value`）                    |
| `treeCheckable: boolean \| VueNode`                                       | `treeCheckable: boolean`                                                                                                             |
| `treeMotion` prop                                                         | 已移除                                                                                                                               |
| `treeTitleRender` 用于节点渲染与 `@change` 回显 label                     | 保留，并在 `change` 事件 / 选中值回显的 `label` 计算中支持：返回 `string \| number` 时作为 label，返回 VNode 时回退到字段值          |
| `OptionList` 自行实现 `filterTreeNode` 过滤并传给 `<Tree>`                | 过滤逻辑收敛到 `useFilterTreeData`，由 `TreeSelect` 统一处理并下发；`OptionList` 不再单独实现过滤                                    |
| `OptionList` 渲染隐藏的 `aria-live` 节点                                  | 已移除                                                                                                                               |
| 事件以 `onXxx` prop 传入                                                  | 保留 `onXxx` props，另新增 `@update:value` / `@change` 事件                                                                          |
| `onSelect` / `onDeselect` 回调携带 `fillLegacyProps` 节点                 | 回调携带原始 `DataNode`（不再注入 deprecated 的 `props` getter）                                                                     |
| `onChange` 的 `extra` 含 `preValue` / `triggerValue` 等                   | `@change` 的 `extra` 保留 `preValue` / `triggerValue` / `checked` / `selected`；移除 deprecated 的 `triggerNode` / `allCheckedNodes` |
| 开发环境 `warningProps` / 重复 `value` 校验                               | 已移除，不做运行时 prop 警告                                                                                                         |
| `onPopupScroll` / `onPopupVisibleChange` 通过 context 透传到 `OptionList` | `OptionList` 直接读取 `context.onPopupScroll`，`onPopupVisibleChange` 在 `TreeSelect` 中触发                                         |

### 已对齐 @v-c 的行为

| 项目                                                                    | 说明                                                                                               |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `change` / `labelInValue` / `showCheckedStrategy` / `maxCount`          | 触发条件与返回值结构与源项目一致                                                                   |
| `treeDataSimpleMode`                                                    | 扁平数据转树配置（`id` / `pId` / `rootPId`）与源项目一致                                           |
| `treeExpandedKeys` / `treeDefaultExpandedKeys` / `treeDefaultExpandAll` | 展开状态受控/非受控与源项目一致，搜索时自动展开全部节点                                            |
| `treeTitleRender`                                                       | 节点标题渲染与选中项 `label` 回显行为已按源项目补齐（仅 `string \| number` 返回值参与 label 计算） |
| `loadData` / `treeLoadedKeys` / `onTreeLoad`                            | 异步加载节点行为与源项目一致（搜索时暂停 `loadData`）                                              |
| `classNames.popup` / `styles.popup`                                     | `item` / `itemTitle` 语义化类名/样式透传给底部 `Tree`                                              |
| Context 注入                                                            | `TreeSelectContextKey` / `LegacyContextKey` 改为 `ComputedRef` 注入，保证 vapor 下响应式更新       |

> 注：`treeData`、`value`、`treeExpandedKeys`、`treeLoadedKeys`、`treeIcon`、`switcherIcon`、`placeholder` 等非 VueNode 类型或函数类型的值仍通过 props 传递，不受此差异影响。
> 事件如果是在 jsx/tsx 中使用，则仍以 `onXxx={xx}` 触发。
> 插槽如果是在 jsx/tsx 中使用，则以 `v-slots={{ slotName: () => <Comp/> }}` 形式使用。

---

## OptionList（子组件）

下拉树形列表，使用 `@vapor-component/tree` 的 `Tree` 渲染，负责键盘导航（方向键、Enter、Esc）、勾选/选中、搜索展开与滚动定位；通过 `TreeSelectContextKey` / `LegacyContextKey` 读取树数据、当前勾选与过滤结果。

### Expose

| 名称      | 类型                                     | 说明         |
| --------- | ---------------------------------------- | ------------ |
| scrollTo  | `(args: number \| ScrollConfig) => void` | 滚动到指定项 |
| onKeyDown | `(event: KeyboardEvent) => void`         | 处理键盘按下 |
| onKeyUp   | `(event: KeyboardEvent) => void`         | 处理键盘抬起 |
