import type {
  DialogSlots,
  IDialogPropTypes as DialogProps,
} from './IDialogPropTypes'

import Panel from './Dialog/Content/Panel.vue'
import DialogWrap from './DialogWrap.vue'

export type { DialogProps, DialogSlots }
export { Panel }

export default DialogWrap
