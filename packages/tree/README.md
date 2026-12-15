# Tree

## Props

| 名称                | 类型                                                       | 默认值       | 说明                                                               |
| ------------------- | ---------------------------------------------------------- | ------------ | ------------------------------------------------------------------ |
| prefixCls           | `string`                                                   | `'vc-tree'`  | 样式类前缀                                                         |
| className           | `string`                                                   | `undefined`  | 自定义类名                                                         |
| style               | `CSSProperties`                                            | `undefined`  | 列表容器样式                                                       |
| styles              | `Partial<Record<SemanticName, CSSProperties>>`             | `undefined`  | 语义化样式                                                         |
| classNames          | `Partial<Record<SemanticName, string>>`                    | `undefined`  | 语义化类名                                                         |
| rootClassName       | `string`                                                   | `undefined`  | 根节点类名                                                         |
| rootStyle           | `CSSProperties`                                            | `undefined`  | 根节点样式                                                         |
| treeData            | `TreeDataType[]`                                           | `undefined`  | 树数据；未传时解析默认插槽中的 `<Tree.TreeNode>`                   |
| fieldNames          | `FieldNames`                                               | `undefined`  | 数据字段映射                                                       |
| selectable          | `boolean`                                                  | `true`       | 节点是否可选中                                                     |
| multiple            | `boolean`                                                  | `false`      | 是否支持多选                                                       |
| checkable           | `boolean \| VueNode`                                       | `false`      | 是否显示复选框（可接受 string \| number \| VNode \| () => VNode）  |
| checkStrictly       | `boolean`                                                  | `false`      | 勾选是否父子不联动                                                 |
| disabled            | `boolean`                                                  | `false`      | 是否禁用整棵树                                                     |
| showLine            | `boolean`                                                  | `false`      | 是否显示连接线                                                     |
| showIcon            | `boolean`                                                  | `true`       | 是否显示图标                                                       |
| icon                | `IconType`                                                 | `undefined`  | 节点图标（可接受 string \| number \| VNode \| () => VNode）        |
| switcherIcon        | `IconType`                                                 | `undefined`  | 展开 / 收起图标（可接受 string \| number \| VNode \| () => VNode） |
| expandAction        | `false \| 'click' \| 'doubleClick'`                        | `false`      | 点击 / 双击展开                                                    |
| defaultExpandParent | `boolean`                                                  | `true`       | 展开节点时自动展开父级                                             |
| autoExpandParent    | `boolean`                                                  | `false`      | 受控 `expandedKeys` 变化时同样补齐父级                             |
| defaultExpandAll    | `boolean`                                                  | `false`      | 默认展开全部节点                                                   |
| defaultExpandedKeys | `Key[]`                                                    | `[]`         | 默认展开节点                                                       |
| expandedKeys        | `Key[]`                                                    | `undefined`  | 当前展开节点（受控）                                               |
| defaultCheckedKeys  | `Key[]`                                                    | `[]`         | 默认勾选节点                                                       |
| checkedKeys         | `Key[] \| { checked: Key[]; halfChecked: Key[] }`          | `undefined`  | 当前勾选节点（受控）                                               |
| defaultSelectedKeys | `Key[]`                                                    | `[]`         | 默认选中节点                                                       |
| selectedKeys        | `Key[]`                                                    | `undefined`  | 当前选中节点（受控）                                               |
| allowDrop           | `(options: AllowDropOptions<TreeDataType>) => boolean`     | `() => true` | 拖拽落点是否允许                                                   |
| titleRender         | `(node: TreeDataType) => any`                              | `undefined`  | 自定义标题渲染                                                     |
| dropIndicatorRender | `(props: DropIndicatorRenderProps) => any`                 | `undefined`  | 自定义拖拽落点指示器                                               |
| loadData            | `(treeNode: EventDataNode<TreeDataType>) => Promise<void>` | `undefined`  | 异步加载节点                                                       |
| loadedKeys          | `Key[]`                                                    | `undefined`  | 已加载节点（受控）                                                 |
| filterTreeNode      | `(treeNode: EventDataNode<TreeDataType>) => boolean`       | `undefined`  | 节点命中时追加 `filter-node` 类                                    |
| height              | `number`                                                   | `undefined`  | 列表高度                                                           |
| itemHeight          | `number`                                                   | `undefined`  | 每项高度（未测量前使用）                                           |
| scrollWidth         | `number`                                                   | `undefined`  | 横向滚动宽度                                                       |
| itemScrollOffset    | `number`                                                   | `undefined`  | 键盘激活节点滚动偏移                                               |
| virtual             | `boolean`                                                  | `true`       | 是否启用虚拟滚动                                                   |
| direction           | `Direction`                                                | `undefined`  | 文字方向，`'ltr' \| 'rtl'`                                         |
| activeKey           | `Key \| null`                                              | `undefined`  | 键盘激活节点（受控）                                               |
| focusable           | `boolean`                                                  | `true`       | 是否可聚焦                                                         |
| tabIndex            | `number`                                                   | `0`          | 键盘导航序号                                                       |

> `SemanticName = 'itemIcon' | 'item' | 'itemTitle' | 'itemSwitcher'`
>
> `type Direction = 'ltr' | 'rtl'`（vapor 中去掉了源项目的 `| undefined`）

### FieldNames

| 名称     | 类型       | 默认值       | 说明           |
| -------- | ---------- | ------------ | -------------- |
| title    | `string`   | `'title'`    | 标题字段名     |
| _title   | `string[]` | `['title']`  | 标题候选字段   |
| key      | `string`   | `'key'`      | 唯一标识字段名 |
| children | `string`   | `'children'` | 子节点字段名   |

### DataNode

| 名称            | 类型                                       | 默认值      | 说明             |
| --------------- | ------------------------------------------ | ----------- | ---------------- |
| key             | `Key`                                      | `undefined` | 节点唯一标识     |
| title           | `VueNode \| ((data: DataNode) => VueNode)` | `undefined` | 节点标题         |
| children        | `DataNode[]`                               | `undefined` | 子节点           |
| checkable       | `boolean`                                  | `undefined` | 该节点是否可勾选 |
| selectable      | `boolean`                                  | `undefined` | 该节点是否可选中 |
| disabled        | `boolean`                                  | `undefined` | 是否禁用         |
| disableCheckbox | `boolean`                                  | `undefined` | 是否禁用勾选框   |
| isLeaf          | `boolean`                                  | `undefined` | 是否叶子节点     |
| icon            | `IconType`                                 | `undefined` | 节点图标         |
| switcherIcon    | `IconType`                                 | `undefined` | 展开 / 收起图标  |
| className       | `string`                                   | `undefined` | 节点类名         |
| style           | `CSSProperties`                            | `undefined` | 节点样式         |

### DraggableUnion

| 形式              | 说明                                                                              |
| ----------------- | --------------------------------------------------------------------------------- |
| `boolean`         | 是否可拖拽（不显示拖拽手柄）                                                      |
| `DraggableFn`     | `(node: DataNode) => boolean`，按节点控制                                         |
| `DraggableConfig` | `{ icon?: any \| false; nodeDraggable?: DraggableFn }`，`icon` 存在时渲染拖拽手柄 |

### AllowDropOptions

| 名称         | 类型           | 默认值      | 说明                       |
| ------------ | -------------- | ----------- | -------------------------- |
| dragNode     | `TreeDataType` | `undefined` | 被拖拽节点数据             |
| dropNode     | `TreeDataType` | `undefined` | 目标节点数据               |
| dropPosition | `-1 \| 0 \| 1` | `undefined` | 上侧间隙 / 内部 / 下侧间隙 |

### DropIndicatorRenderProps

| 名称            | 类型           | 默认值 |
| --------------- | -------------- | ------ |
| dropPosition    | `-1 \| 0 \| 1` | —      |
| dropLevelOffset | `number`       | —      |
| indent          | `number`       | —      |
| prefixCls       | `string`       | —      |
| direction       | `Direction`    | —      |

## Events

| 名称          | 参数                                                                                                                                         | 说明             |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| keydown       | `(e: KeyboardEvent)`                                                                                                                         | 键盘按下         |
| focus         | `(e: FocusEvent)`                                                                                                                            | 聚焦             |
| blur          | `(e: FocusEvent)`                                                                                                                            | 失焦             |
| mousedown     | `(e: MouseEvent)`                                                                                                                            | 列表容器按下     |
| contextmenu   | `(e: MouseEvent)`                                                                                                                            | 列表容器右键     |
| scroll        | `(e: Event)`                                                                                                                                 | 滚动             |
| click         | `(e: MouseEvent, node: EventDataNode)`                                                                                                       | 节点点击         |
| double-click  | `(e: MouseEvent, node: EventDataNode)`                                                                                                       | 节点双击         |
| active-change | `(key: Key \| null)`                                                                                                                         | 键盘激活节点变化 |
| expand        | `(keys: Key[], info: { node: EventDataNode; expanded: boolean; nativeEvent: MouseEvent })`                                                   | 展开 / 收起      |
| check         | `(checked: { checked: Key[]; halfChecked: Key[] } \| Key[], info: CheckInfo)`                                                                | 勾选变化         |
| select        | `(keys: Key[], info: { event: 'select'; selected: boolean; node: EventDataNode; selectedNodes: TreeDataType[]; nativeEvent: MouseEvent })`   | 选中变化         |
| load          | `(keys: Key[], info: { event: 'load'; node: EventDataNode })`                                                                                | 异步加载完成     |
| mouse-enter   | `(info: { event: MouseEvent; node: EventDataNode })`                                                                                         | 鼠标进入节点     |
| mouse-leave   | `(info: { event: MouseEvent; node: EventDataNode })`                                                                                         | 鼠标离开节点     |
| right-click   | `(info: { event: MouseEvent; node: EventDataNode })`                                                                                         | 右键             |
| drag-start    | `(info: { event: DragEvent; node: EventDataNode })`                                                                                          | 拖拽开始         |
| drag-enter    | `(info: { event: DragEvent; node: EventDataNode; expandedKeys: Key[] })`                                                                     | 拖入节点         |
| drag-over     | `(info: { event: DragEvent; node: EventDataNode })`                                                                                          | 拖拽经过         |
| drag-leave    | `(info: { event: DragEvent; node: EventDataNode })`                                                                                          | 拖拽离开         |
| drag-end      | `(info: { event: DragEvent; node: EventDataNode })`                                                                                          | 拖拽结束         |
| drop          | `(info: { event: DragEvent; node: EventDataNode; dragNode: EventDataNode; dragNodesKeys: Key[]; dropToGap: boolean; dropPosition: number })` | 放下             |

## Slots

| 名称                | 作用域                                                                                                             | 说明                                         |
| ------------------- | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| default             | —                                                                                                                  | 放置 `<Tree.TreeNode>` 构造树数据            |
| draggable-icon      | —                                                                                                                  | 自定义拖拽手柄内容                           |
| dropIndicatorRender | `{ dropPosition: -1 \| 0 \| 1; dropLevelOffset: number; indent: number; prefixCls: string; direction: Direction }` | 自定义拖拽落点指示器；未提供时渲染默认指示器 |

> `#dropIndicatorRender` 由 `Tree` → `NodeList` → `TreeNode` 逐层以 `<template #slot>` 透传，最终由 `TreeNode` 的 `<slot>` 渲染，作用域由各节点自己的落点计算得出。
> 插槽返回的 VNode / 组件直接作为节点内容渲染，不经过 `<component :is>`。

## Expose

| 名称      | 类型                                                    | 说明                               |
| --------- | ------------------------------------------------------- | ---------------------------------- |
| scrollTo  | `(scroll?: number \| TreeScrollConfig \| null) => void` | 滚动到指定位置 / 索引键 / 节点 key |
| onKeyDown | `(event: KeyboardEvent) => void`                        | 手动触发键盘导航                   |

## 与 @v-c 差异

| @v-c (vdom)                                                                   | vapor SFC                                                                                                    |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `onExpand` / `onSelect` / `onCheck` / `onLoad` / `onDragStart` 等 prop        | `@expand` / `@select` / `@check` / `@load` / `@drag-start` 事件                                              |
| `dropIndicatorRender` prop（函数返回 VNode）                                  | 改为 `#dropIndicatorRender` 插槽；prop 仅保留类型兼容，**在 vapor 中不生效**                                 |
| `TreeNode` 中 `props.checkable === false` / `props.selectable` 逐节点覆盖全局 | `TreeNode` 直接读 context 的全局 `checkable` / `selectable`，节点级 `checkable` / `selectable` 不生效        |
| `draggable.icon` 直接渲染                                                     | 额外提供 `#draggable-icon` 插槽覆盖手柄内容                                                                  |
| 展开 / 收起由 `MotionTreeNode` + CSSMotion 提供过渡动画                       | `NodeList` 中 `findExpandedKeys` 命中时直接切换到最终数据，无过渡动画                                        |
| `checkable` / `icon` / `switcherIcon` 传入 VNode 或返回 VNode 的函数          | 类型保留，但模板以 `{{ }}` 插值渲染，实际仅支持 string \| number                                             |
| `Tree.TreeNode` 静态属性挂载                                                  | `Tree.TreeNode` 保留，`MotionTreeNode` 额外挂载到 `Tree` 上                                                  |
| `TreeContextKey` 为 `InjectionKey<TreeContextProps>`，注入 `reactive` 对象    | 保持一致；额外导出 `useTreeContext` / `provideTreeContext` / `useUnstableContext` / `useComputedTreeContext` |
| `TreeContextProps` 为 `reactive` + `watchEffect` 同步写入                     | 改为 `reactive` + 全属性 getter，保证 vapor 下属性变化能触发 `computed`                                      |

> 注：`treeData`、`expandedKeys`、`selectedKeys`、`checkedKeys`、`height`、`itemHeight`、`prefixCls`、`direction` 等非 VueNode 类型的值仍通过 props 传递，不受此差异影响。
> 事件如果是在 jsx/tsx 中使用，则仍以 `onExpand={fn}` 触发
> 插槽如果是在 jsx/tsx 中使用，则通过组件 `slots` 选项传入；vapor 不支持 `v-slots` 指令（会报 `Failed to resolve directive: slots`）

### 已与 @v-c 对齐

| 项目            | 说明                                                                                                                |
| --------------- | ------------------------------------------------------------------------------------------------------------------- |
| 节点拖拽        | `TreeNode` 根 `div` 已挂载 `draggable` 与 `dragstart` / `dragenter` / `dragover` / `dragleave` / `drop` / `dragend` |
| 点击触发        | `selector` / `checkbox` / `switcher` 统一使用 `click`（此前误用 `mousedown`）                                       |
| Context 结构    | `TreeContextKey` 注入普通 `reactive` 对象，`useTreeContext()` 默认可返回 `null`，与源项目一致                       |
| 落点指示器      | 默认渲染 `DropIndicator`；`#dropIndicatorRender` 插槽可覆盖，作用域字段与 vdom 一致                                 |
| `icon` 类型守卫 | 与源项目一致，消除了 `VueNode` 被当作函数调用导致的类型错误                                                         |
| `direction`     | 补齐 `'ltr'` 默认值，`calcDropPosition` 不再收到 `undefined`                                                        |
| `onNodeLoad`    | 返回类型修正为 `Promise<void> \| void`，展开失败时能正确回滚                                                        |
| 类型检查        | 修复了 11 条类型错误；剩余 6 条均为未使用泛型参数 / 未使用 import，属预存噪音                                       |

### 仍存在的实现限制

| 项目                              | 原因                                                                                    |
| --------------------------------- | --------------------------------------------------------------------------------------- |
| `dropIndicatorRender` prop 不生效 | vapor 中 `<component :is>` 无法渲染函数返回的 VNode，故改用 `#dropIndicatorRender` 插槽 |
| `checkable` 传 VNode              | vapor 模板以 `{{ }}` 插值，实际仅支持 string / number                                   |
| 节点级 `checkable` / `selectable` | vapor 会把未声明 boolean prop 强制为 `false`，无法区分“未传”与“显式 false”              |
| 展开动画                          | 无 CSSTransition 等价物，`NodeList` 直接切换数据                                        |

---

## TreeNode（子组件）

### Props

| 名称              | 类型                                           | 默认值      | 说明                     |
| ----------------- | ---------------------------------------------- | ----------- | ------------------------ |
| eventKey          | `Key`                                          | `undefined` | 节点唯一标识，由父级传入 |
| prefixCls         | `string`                                       | `undefined` | 样式类前缀               |
| className         | `string`                                       | `undefined` | 自定义类名               |
| style             | `CSSProperties`                                | `undefined` | 自定义样式               |
| id                | `Key`                                          | `undefined` | 节点 id                  |
| treeId            | `string`                                       | `undefined` | 所属树的 id              |
| expanded          | `boolean`                                      | `undefined` | 是否展开，由父级传入     |
| selected          | `boolean`                                      | `undefined` | 是否选中，由父级传入     |
| checked           | `boolean`                                      | `undefined` | 是否勾选，由父级传入     |
| loaded            | `boolean`                                      | `undefined` | 是否已加载，由父级传入   |
| loading           | `boolean`                                      | `undefined` | 是否加载中，由父级传入   |
| halfChecked       | `boolean`                                      | `undefined` | 是否半勾选，由父级传入   |
| title             | `VueNode \| ((data: TreeDataType) => VueNode)` | `undefined` | 节点标题                 |
| dragOver          | `boolean`                                      | `undefined` | 是否拖拽悬停             |
| dragOverGapTop    | `boolean`                                      | `undefined` | 是否拖拽到上间隙         |
| dragOverGapBottom | `boolean`                                      | `undefined` | 是否拖拽到下间隙         |
| pos               | `string`                                       | `undefined` | 节点位置                 |
| domRef            | `HTMLDivElement`                               | `undefined` | 节点 DOM 引用            |
| data              | `TreeDataType`                                 | `undefined` | 节点数据                 |
| isStart           | `boolean[]`                                    | `undefined` | 各级是否为起始节点       |
| isEnd             | `boolean[]`                                    | `undefined` | 各级是否为结束节点       |
| active            | `boolean`                                      | `undefined` | 是否键盘激活             |
| isLeaf            | `boolean`                                      | `undefined` | 是否叶子节点             |
| checkable         | `boolean`                                      | `undefined` | 是否显示勾选框           |
| selectable        | `boolean`                                      | `undefined` | 是否可选中               |
| disabled          | `boolean`                                      | `undefined` | 是否禁用                 |
| disableCheckbox   | `boolean`                                      | `undefined` | 是否禁用勾选框           |
| icon              | `IconType`                                     | `undefined` | 节点图标                 |
| switcherIcon      | `IconType`                                     | `undefined` | 展开 / 收起图标          |
| children          | `VueNode`                                      | `undefined` | 子节点                   |

### Slots

| 名称           | 作用域 | 说明         |
| -------------- | ------ | ------------ |
| draggable-icon | —      | 拖拽手柄内容 |

> 注：`title`、`icon`、`switcherIcon`、`children` 为 VueNode 类型但仍通过 props 传递。
> 注：`#dropIndicatorRender` 插槽声明在 `Tree` 上，`Tree` 通过 context（`dropIndicatorSlot`）下发给每个 `TreeNode`，由其按各自落点作用域调用。因此该插槽只在 `Tree` 层级使用；单独使用 `TreeNode` 时改传 `dropIndicatorRender` prop。

---

## useTree

| 名称    | 类型                                                                                                   | 说明                         |
| ------- | ------------------------------------------------------------------------------------------------------ | ---------------------------- |
| 参数    | `(treeData: MaybeRefOrGetter<TreeDataType[]>, config?: { fieldNames?: MaybeRefOrGetter<FieldNames> })` | 树数据与字段映射             |
| getPath | `(key: Key) => DataEntity<TreeDataType>[]`                                                             | 从根到目标节点的 entity 路径 |
