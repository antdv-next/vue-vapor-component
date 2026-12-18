# Pagination

分页组件（`@vapor-component/pagination`），默认导出 `Pagination`。内置多语言文案位于 `src/locale/*.ts`，默认 `zh_CN`。

## Props

`PaginationProps`（定义于 `src/interface.ts`）：

| 名称                         | 类型                                                     | 默认值            | 说明                                                                  |
| ---------------------------- | -------------------------------------------------------- | ----------------- | --------------------------------------------------------------------- |
| prefixCls                    | `string`                                                 | `'vc-pagination'` | 样式类前缀                                                            |
| selectPrefixCls              | `string`                                                 | `'vc-select'`     | 内部 Select（size changer）样式类前缀                                 |
| current                      | `number`                                                 | `undefined`       | 当前页码（受控）                                                      |
| defaultCurrent               | `number`                                                 | `1`               | 默认当前页                                                            |
| total                        | `number`                                                 | `0`               | 数据总数                                                              |
| pageSize                     | `number`                                                 | `undefined`       | 每页条数（受控）                                                      |
| defaultPageSize              | `number`                                                 | `10`              | 默认每页条数                                                          |
| pageSizeOptions              | `number[]`                                               | `undefined`       | 每页条数选项（缺省 `[10, 20, 50, 100]`）                              |
| hideOnSinglePage             | `boolean`                                                | `undefined`       | 只有一页时是否隐藏                                                    |
| align                        | `'start' \| 'center' \| 'end'`                           | `undefined`       | 对齐方向                                                              |
| showSizeChanger              | `boolean`                                                | `undefined`       | 是否显示每页条数切换（缺省按 `total > totalBoundaryShowSizeChanger`） |
| showLessItems                | `boolean`                                                | `undefined`       | 收窄页码/跳页范围（3 页代替 5 页）                                    |
| showPrevNextJumpers          | `boolean`                                                | `true`            | 是否显示快速跳页按钮（jump-prev / jump-next）                         |
| showQuickJumper              | `boolean \| { goButton?: boolean \| string \| VueNode }` | `undefined`       | 是否显示快速跳页输入                                                  |
| showTitle                    | `boolean`                                                | `true`            | 是否显示原生 `title` 提示                                             |
| simple                       | `boolean \| { readOnly?: boolean }`                      | `undefined`       | 简洁模式（对象形式可设 `readOnly`）                                   |
| disabled                     | `boolean`                                                | `undefined`       | 是否禁用                                                              |
| locale                       | `PaginationLocale`                                       | `undefined`       | 文案配置（默认 `zh_CN`）                                              |
| classNames                   | `Partial<Record<'item', string>>`                        | `undefined`       | 语义化类名（`SemanticName` 仅 `item`）                                |
| styles                       | `Partial<Record<'item', CSSProperties>>`                 | `undefined`       | 语义化样式（`SemanticName` 仅 `item`）                                |
| role                         | `string`                                                 | `undefined`       | 容器 WAI-ARIA 角色                                                    |
| totalBoundaryShowSizeChanger | `number`                                                 | `50`              | 显示 size changer 的 `total` 阈值                                     |

> `VueNode` 可接受 `string | number | VNode`。
> 根元素上的 `class` / `style` / `data-*` / `aria-*` 通过 attrs 透传（`inheritAttrs: false`）。

## Events

| 名称           | 参数                                                             | 说明                                                  |
| -------------- | ---------------------------------------------------------------- | ----------------------------------------------------- |
| change         | `(page: number, pageSize: number, info: PaginationOnChangeInfo)` | 页码改变；`info.recommendPage` 为尺寸变化后建议停留页 |
| showSizeChange | `(current: number, size: number)`                                | 每页条数改变                                          |

## Slots

| 名称         | 作用域                                                                                                   | 说明                    |
| ------------ | -------------------------------------------------------------------------------------------------------- | ----------------------- |
| itemRender   | `{ page: number, type: 'page' \| 'prev' \| 'next' \| 'jump-prev' \| 'jump-next', defaultNode: VueNode }` | 自定义页码/翻页按钮渲染 |
| showTotal    | `{ total: number, range: [number, number] }`                                                             | 显示数据总数            |
| prevIcon     | —                                                                                                        | 上一页图标              |
| nextIcon     | —                                                                                                        | 下一页图标              |
| jumpPrevIcon | —                                                                                                        | 向前快速跳页图标        |
| jumpNextIcon | —                                                                                                        | 向后快速跳页图标        |

> `defaultNode` 为组件默认渲染的节点（如 `<a rel="nofollow">3</a>`、默认翻页按钮），可在插槽内复用或替换。
> 提供 `jumpPrevIcon` / `jumpNextIcon` 插槽时，根节点会追加 `-jump-prev-custom-icon` / `-jump-next-custom-icon` 类名（与 @v-c 传自定义 icon 时的行为一致）。

## 内部组件

### Options（size changer / 快速跳页）

`OptionsProps`：

| 名称            | 类型                                   | 默认值      | 说明                  |
| --------------- | -------------------------------------- | ----------- | --------------------- |
| disabled        | `boolean`                              | `undefined` | 是否禁用              |
| locale          | `PaginationLocale`                     | —           | 文案（必填）          |
| rootPrefixCls   | `string`                               | —           | 样式类前缀（必填）    |
| pageSize        | `number`                               | —           | 当前每页条数（必填）  |
| pageSizeOptions | `number[]`                             | `undefined` | 每页条数选项          |
| goButton        | `boolean \| string \| VueNode`         | `undefined` | 确认按钮内容          |
| buildOptionText | `(value: string \| number) => string`  | `undefined` | 自定义选项文案        |
| changeSize      | `(size: number) => void`               | `undefined` | 每页条数改变回调      |
| quickGo         | `(value: number \| undefined) => void` | `undefined` | 快速跳页回调          |
| showSizeChanger | `boolean`                              | —           | 是否显示 size changer |

| Slots       | 作用域                                                                                                                                                                              | 说明                     |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| sizeChanger | `{ disabled: boolean, size: number, onSizeChange: (value: string \| number) => void, ariaLabel: string, className: string, options: { label: string, value: string \| number }[] }` | 自定义 size changer 渲染 |

### Pager（单个页码项）

`PagerProps`。注意：`Pager.vue` 当前未被 `Pagination.vue` 引用，页码 `<li>` 在 `Pagination.vue` 内联渲染。

| 名称          | 类型      | 默认值      | 说明               |
| ------------- | --------- | ----------- | ------------------ |
| rootPrefixCls | `string`  | —           | 样式类前缀（必填） |
| page          | `number`  | —           | 页码（必填）       |
| active        | `boolean` | `undefined` | 是否当前页         |
| showTitle     | `boolean` | —           | 是否显示 title     |

| Events | 参数             | 说明     |
| ------ | ---------------- | -------- |
| click  | `(page: number)` | 点击页码 |

| Slots      | 作用域                                                 | 说明           |
| ---------- | ------------------------------------------------------ | -------------- |
| itemRender | `{ page: number, type: 'page', defaultNode: VueNode }` | 自定义页码内容 |

## 与 @v-c 差异

| @v-c (vdom)                                                | vapor SFC                                                                    |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `onChange(page, pageSize, info?)` prop                     | `@change` 事件，`info.recommendPage` 随 `change` 透出                        |
| `onShowSizeChange(current, size)` prop                     | `@showSizeChange` 事件                                                       |
| `changePageSize` 计算 `recommendPage` 并随 `onChange` 上报 | 已对齐                                                                       |
| `PaginationData` / `PaginationOnChangeInfo` 类型导出       | `PaginationOnChangeInfo` 已导出；`PaginationData` 未导出（props 直接定义）   |
| dev 模式警告 `current` 无 `onChange`（warning）            | 未实现                                                                       |
| 键盘 Enter / Space（`isEnterOrSpaceKey`）触发翻页          | 已对齐（Enter / Space 均触发并 `preventDefault`）                            |
| `Pager.tsx` + `PaginationItem.tsx` 子组件组合              | 页码项在 `Pagination.vue` 内联渲染（`Pager.vue` 未被引用）                   |
| `itemRender` / `showTotal` / `sizeChangerRender` 函数 prop | 作用域插槽 `#itemRender` / `#showTotal` / `#sizeChanger`（Options 内部组件） |
| `prevIcon` / `nextIcon` / `jumpPrevIcon` / `jumpNextIcon`  | 插槽 `#prevIcon` / `#nextIcon` / `#jumpPrevIcon` / `#jumpNextIcon`           |

> 注：`prefixCls`、`current`、`disabled`、`simple` 等非 VueNode 类型的值仍通过 props 传递，不受此差异影响。
