import type {
  DialogEmits,
  DialogSlots,
  IDialogPropTypes as DialogProps,
} from './interface'

import Panel from './Dialog/Content/Panel.vue'
import DialogWrap from './DialogWrap.vue'

export type { DialogEmits, DialogProps, DialogSlots }
export { Panel }

export default DialogWrap
