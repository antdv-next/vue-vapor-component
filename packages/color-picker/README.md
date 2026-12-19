# ColorPicker

颜色选择器（`@vapor-component/color-picker`）。默认导出 `ColorPicker`，同时以静态属性挂载 `Picker`、`Slider`、`ColorBlock`；另命名导出 `Color` 类。

## Props

`ColorPickerProps`（定义于 `src/interface.ts`）：

| 名称          | 类型                                          | 默认值              | 说明                                                                                            |
| ------------- | --------------------------------------------- | ------------------- | ----------------------------------------------------------------------------------------------- |
| prefixCls     | `string`                                      | `'vc-color-picker'` | 样式类前缀                                                                                      |
| value         | `ColorGenInput`                               | `undefined`         | 当前颜色（受控）。`ColorGenInput = string \| number \| RGB \| RGBA \| HSB \| HSBA \| any`       |
| defaultValue  | `ColorGenInput`                               | `undefined`         | 默认颜色（缺省 `#1677ff`）                                                                      |
| valueFormat   | `ColorFormatType \| ((value: any) => string)` | `undefined`         | 输出格式：`'hex' \| 'rgb' \| 'hsb'` 或自定义函数；缺省输出 `Color` 实例                         |
| disabled      | `boolean`                                     | `false`             | 是否禁用                                                                                        |
| disabledAlpha | `boolean`                                     | `false`             | 是否禁用透明度选择                                                                              |
| locale        | `ColorPickerLocale`                           | `undefined`         | 无障碍文案（默认 `Color picker` / `2D slider` / `Hue` / `Alpha` / `Saturation` / `Brightness`） |

> 根节点 `class` / `style` 通过 attrs 透传（`inheritAttrs: false`）。

## Events

| 名称           | 参数                                                                           | 说明                                     |
| -------------- | ------------------------------------------------------------------------------ | ---------------------------------------- |
| change         | `(value: Color \| string, info?: { type?: 'hue' \| 'alpha'; value?: number })` | 颜色变化（拖动 / 输入过程中持续触发）    |
| changeComplete | `(value: Color \| string, info?: { type?: 'hue' \| 'alpha'; value?: number })` | 交互结束（松手 / 失焦 / 键盘抬起）时触发 |
| update:value   | `(value: Color \| string)`                                                     | `v-model:value` 更新                     |

## Slots

| 名称        | 作用域           | 说明                                                                  |
| ----------- | ---------------- | --------------------------------------------------------------------- |
| panelRender | `{ panel: any }` | 自定义面板。未提供时默认渲染饱和度面板 + 色相/透明度滑条 + 颜色预览块 |

> 对应 @v-c 的 `panelRender?: (panel: VNode) => VNode`；vapor 版以作用域插槽暴露，可完全替换默认面板。

## Expose

无（`ColorPicker.vue` 未调用 `defineExpose`）。

## 导出内容

`src/index.ts`：

- 默认导出 `ColorPicker`（类型上挂有 `Picker` / `Slider` / `ColorBlock` 静态属性）
- 命名导出 `Color`（`src/color.ts` 的 `Color` 类）
- 类型导出：`ColorPickerProps`、`ColorGenInput`、`ColorValueType`、`ColorFormatType`、`HsbaColorType`、`HSB`、`HSBA`、`RGB`、`RGBA`、`TransformOffset`、`ColorPickerEmits`、`ColorPickerSlots`、`ColorPickerLocale`

## 内部子组件

### 类型

| 名称              | 说明                                                               |
| ----------------- | ------------------------------------------------------------------ |
| `ColorGenInput`   | `string \| number \| RGB \| RGBA \| HSB \| HSBA \| T`（`T = any`） |
| `ColorValueType`  | `T \| string`（`T = any`）                                         |
| `ColorFormatType` | `'hex' \| 'rgb' \| 'hsb'`                                          |
| `HsbaColorType`   | `'hue' \| 'alpha'`                                                 |
| `TransformOffset` | `{ x: number; y: number }`                                         |

### Picker（饱和度面板）

`PickerProps`：

| 名称      | 类型                | 默认值      | 说明                           |
| --------- | ------------------- | ----------- | ------------------------------ |
| prefixCls | `string`            | —           | 样式类前缀                     |
| color     | `any`               | `undefined` | 当前颜色                       |
| disabled  | `boolean`           | `undefined` | 是否禁用拖动                   |
| locale    | `ColorPickerLocale` | `undefined` | 无障碍文案（缺省使用默认英文） |

| Events         | 参数             | 说明     |
| -------------- | ---------------- | -------- |
| change         | `(color: Color)` | 颜色变化 |
| changeComplete | `(color: Color)` | 交互结束 |

### Slider（色相 / 透明度滑条）

`SliderProps`：

| 名称         | 类型                                   | 默认值      | 说明                               |
| ------------ | -------------------------------------- | ----------- | ---------------------------------- |
| prefixCls    | `string`                               | —           | 样式类前缀                         |
| colors       | `{ percent: number; color: string }[]` | —           | 渐变颜色节点                       |
| min          | `number`                               | —           | 最小值                             |
| max          | `number`                               | —           | 最大值                             |
| value        | `number`                               | —           | 当前值                             |
| disabled     | `boolean`                              | `undefined` | 是否禁用                           |
| type         | `HsbaColorType`                        | —           | `'hue' \| 'alpha'`                 |
| color        | `any`                                  | `undefined` | 当前颜色                           |
| 'aria-label' | `string`                               | `undefined` | 无障碍名称（缺省 `Hue` / `Alpha`） |

| Events         | 参数              | 说明     |
| -------------- | ----------------- | -------- |
| change         | `(value: number)` | 数值变化 |
| changeComplete | `(value: number)` | 交互结束 |

### ColorBlock（颜色预览块）

| 名称      | 类型     | 默认值      | 说明       |
| --------- | -------- | ----------- | ---------- |
| color     | `string` | —           | 预览颜色   |
| prefixCls | `string` | `undefined` | 样式类前缀 |

### Handler（拖动手柄）

`HandlerProps`（定义于 `src/interface.ts`）：

| 名称      | 类型          | 默认值      | 说明                               |
| --------- | ------------- | ----------- | ---------------------------------- |
| size      | `HandlerSize` | `'default'` | 手柄尺寸（`'default' \| 'small'`） |
| color     | `string`      | `undefined` | 手柄颜色                           |
| prefixCls | `string`      | `undefined` | 样式类前缀                         |
| disabled  | `boolean`     | `undefined` | 是否禁用                           |
| x         | `HandlerAxis` | `undefined` | 水平轴无障碍/键盘输入配置          |
| y         | `HandlerAxis` | `undefined` | 垂直轴无障碍/键盘输入配置          |

`HandlerAxis`：

| 名称                   | 类型                      | 默认值      | 说明           |
| ---------------------- | ------------------------- | ----------- | -------------- |
| value                  | `number`                  | —           | 当前值         |
| min                    | `number`                  | `0`         | 最小值         |
| max                    | `number`                  | `100`       | 最大值         |
| 'aria-label'           | `string`                  | `undefined` | 无障碍名称     |
| 'aria-roledescription' | `string`                  | `undefined` | 无障碍角色描述 |
| 'aria-valuetext'       | `string`                  | `undefined` | 无障碍值文本   |
| onChange               | `(value: number) => void` | —           | 值变化回调     |
| onChangeComplete       | `(value: number) => void` | —           | 交互结束回调   |

> `Handler` 内部渲染隐藏的 `input[type=range]`（`{prefixCls}-handler-range`），支持方向键 / Home / End / PageUp / PageDown 键盘操作与屏幕阅读器；聚焦、`aria-orientation`、`tabindex`、`aria-hidden` 等行为与 @v-c 一致。

### Gradient（渐变背景）

| 名称      | 类型                | 默认值       | 说明               |
| --------- | ------------------- | ------------ | ------------------ |
| colors    | `(string \| any)[]` | —            | 渐变颜色列表       |
| direction | `string`            | `'to right'` | 渐变方向           |
| type      | `HsbaColorType`     | `undefined`  | `'hue' \| 'alpha'` |
| prefixCls | `string`            | `undefined`  | 样式类前缀         |

### Transform（定位包裹层）

| 名称 | 类型     | 默认值 | 说明           |
| ---- | -------- | ------ | -------------- |
| x    | `number` | —      | 水平位置百分比 |
| y    | `number` | —      | 垂直位置百分比 |

| Expose          | 类型                  | 说明       |
| --------------- | --------------------- | ---------- |
| transformDomRef | `Ref<HTMLDivElement>` | 包裹层 DOM |

### Palette（调色板容器）

| 名称      | 类型     | 默认值      | 说明       |
| --------- | -------- | ----------- | ---------- |
| prefixCls | `string` | `undefined` | 样式类前缀 |

## 与 @v-c 差异

| @v-c (vdom)                                                    | vapor SFC                                                               |
| -------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `onChange` prop                                                | `@change` 事件                                                          |
| `onChangeComplete` prop                                        | `@change-complete` 事件                                                 |
| `onUpdate:value` prop                                          | `@update:value` 事件（`v-model:value`）                                 |
| `panelRender?: (panel: VNode) => VNode`                        | 作用域插槽 `#panelRender`                         |
| `components` prop（自定义 `Slider` 等子组件）                  | 未实现                                                                  |
| `class` / `style` props                                        | 通过 attrs 透传（`inheritAttrs: false`）                                |
| `ColorPickerProps extends Omit<BaseColorPickerProps, 'color'>` | 直接定义 `ColorPickerProps`（未导出 `BaseColorPickerProps`）            |
| `Picker` / `Slider` / `ColorBlock` 命名导出                    | 静态属性挂载于默认导出 `ColorPicker.Picker` / `.Slider` / `.ColorBlock` |
| `Picker` 使用 `useEvent` 包装回调                              | 直接回调                                                                |

| `Gradient` 使用 `colors`（字符串数组） | `colors: (string \| any)[]` |

> 注：`string`、`number`、`boolean` 等非 VueNode 类型的值仍通过 props 传递。
> 事件如果是在 jsx/tsx 中使用，则仍以 `onXxx={xx}` 触发。
