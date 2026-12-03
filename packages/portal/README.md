# Portal

## Props

| 名称         | 类型           | 默认值      | 说明                                                           |
| ------------ | -------------- | ----------- | -------------------------------------------------------------- |
| getContainer | `GetContainer` | `undefined` | 自定义容器元素。`open` 时默认在 `document.body` 下创建 `div`   |
| open         | `boolean`      | `undefined` | 是否显示 portal 内容                                           |
| autoDestroy  | `boolean`      | `true`      | 当 `open` 为 `false` 时移除内容。设为 `false` 则不处理移除过程 |
| autoLock     | `boolean`      | `undefined` | 打开时锁定屏幕滚动                                             |
| debug        | `string`       | `undefined` | 调试名称（`@private`，生产环境勿用）                           |

## Events

| 名称 | 参数                                             | 说明              |
| ---- | ------------------------------------------------ | ----------------- |
| esc  | `(info: { top: boolean; event: KeyboardEvent })` | 按下 Esc 键时触发 |

## Slots

| 名称    | 作用域 | 说明        |
| ------- | ------ | ----------- |
| default | —      | portal 内容 |

## Expose

| 名称      | 类型           | 说明         |
| --------- | -------------- | ------------ |
| elementEl | `Ref<unknown>` | 内部元素引用 |

## 与 @v-c 差异

| @v-c (vdom)  | vapor SFC   |
| ------------ | ----------- |
| `onEsc` prop | `@esc` 事件 |

> 注：`getContainer`、`open`、`autoDestroy`、`autoLock` 等非 VueNode 类型的值仍通过 props 传递。
>
> 其他差异：
>
> - vc 通过 `filterEmpty` 过滤默认插槽空内容，vapor 直接渲染 `<slot />`
> - vc 使用 `setRef` 将 teleport 子元素的 ref 赋给 `elementEl`，vapor 版本 `elementEl` 仅声明未赋值（`Ref` 保持为空）
