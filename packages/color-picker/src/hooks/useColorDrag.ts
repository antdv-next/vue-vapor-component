import type { Ref } from 'vue'

import type { Color } from '../color'
import type { TransformOffset } from '../interface'

import { onScopeDispose, ref, watch } from 'vue'

type EventType = MouseEvent | TouchEvent
type EventHandle = (e: EventType) => void
type WindowEventHandler = (e: Event) => void

interface useColorDragProps {
  /** Getter so the offset follows controlled value changes */
  color: () => Color | undefined
  containerRef: Ref<HTMLDivElement>
  targetRef: Ref<{ transformDomRef: HTMLDivElement }>
  direction?: 'x' | 'y'
  onDragChange?: (offset: TransformOffset) => void
  onDragChangeComplete?: () => void
  /** Called when an active drag ends without completing (touch cancel or disabled) */
  onDragCancel?: () => void
  calculate?: () => TransformOffset
  /** Getter so toggling `disabled` takes effect without remounting */
  disabledDrag?: () => boolean
}

function getPosition(e: EventType) {
  const obj = 'touches' in e ? e.touches[0]! : (e as MouseEvent)
  const scrollXOffset =
    document.documentElement.scrollLeft ||
    document.body.scrollLeft ||
    window.pageXOffset
  const scrollYOffset =
    document.documentElement.scrollTop ||
    document.body.scrollTop ||
    window.pageYOffset
  return {
    pageX: obj.pageX - scrollXOffset,
    pageY: obj.pageY - scrollYOffset,
  }
}

function useColorDrag(
  props: useColorDragProps,
): [Ref<TransformOffset>, EventHandle] {
  const {
    targetRef,
    containerRef,
    direction,
    onDragChange,
    onDragChangeComplete,
    onDragCancel,
    calculate,
    disabledDrag,
  } = props

  const offsetValue = ref<TransformOffset>({ x: 0, y: 0 })
  // Plain variables (React's `useRef`): `removeEventListener` runs from a
  // scope disposal, which on unmount executes inside the parent's render
  // effect, where reading and writing a ref would re-trigger that parent.
  let mouseMoveHandler: EventHandle = () => {}
  let mouseUpHandler: EventHandle = () => {}
  let leaveHandler: EventHandle = () => {}
  let blurHandler: WindowEventHandler = () => {}

  const removeEventListener = () => {
    document.removeEventListener('mousemove', mouseMoveHandler)
    document.removeEventListener('mouseup', mouseUpHandler)
    document.removeEventListener('touchmove', mouseMoveHandler)
    document.removeEventListener('touchend', mouseUpHandler)
    document.removeEventListener('touchcancel', mouseUpHandler)
    document.removeEventListener('mouseleave', leaveHandler)
    window.removeEventListener('blur', blurHandler)
    mouseMoveHandler = () => {}
    mouseUpHandler = () => {}
    leaveHandler = () => {}
    blurHandler = () => {}
  }

  // Always get position from `color`, including controlled and keyboard changes.
  watch(
    props.color,
    () => {
      offsetValue.value = calculate!()
    },
    {
      immediate: true,
    },
  )

  // Only unmount detaches an in-progress drag; color updates during a drag must not.
  onScopeDispose(removeEventListener)

  // Disabling the picker stops an in-progress drag without completing it.
  watch(
    () => !!disabledDrag?.(),
    disabled => {
      if (disabled) {
        removeEventListener()
        onDragCancel?.()
      }
    },
  )

  const updateOffset: EventHandle = e => {
    if (!containerRef.value || !targetRef.value) {
      return
    }
    const { pageX, pageY } = getPosition(e)
    const {
      x: rectX,
      y: rectY,
      width,
      height,
    } = containerRef.value.getBoundingClientRect()
    const { width: targetWidth, height: targetHeight } =
      targetRef.value.transformDomRef.getBoundingClientRect()

    const percentX = ((pageX - rectX) / width) * 100
    const percentY = ((pageY - rectY) / height) * 100

    const offsetX = Math.max(0, Math.min(percentX, 100))
    const offsetY = Math.max(0, Math.min(percentY, 100))

    const calcOffset: TransformOffset = {
      x: offsetX,
      y: direction === 'x' ? offsetValue.value.y : offsetY,
    }

    // Exclusion of boundary cases
    if (
      (targetWidth === 0 && targetHeight === 0) ||
      targetWidth !== targetHeight
    ) {
      return
    }

    offsetValue.value = calcOffset
    onDragChange?.(calcOffset)
  }

  const onDragMove: EventHandle = e => {
    // Mouseup can be lost when the pointer leaves the window mid-drag; treat a
    // move with no pressed buttons as the end of the drag.
    if (!('touches' in e) && (e as MouseEvent).buttons === 0) {
      onDragStop(e)
      return
    }
    e.preventDefault()
    updateOffset(e)
  }

  const onDragStop: EventHandle = e => {
    const canceled = e.type === 'touchcancel'
    if (!canceled) {
      e.preventDefault()
    }
    removeEventListener()
    if (!canceled) {
      onDragChangeComplete?.()
    } else {
      onDragCancel?.()
    }
  }

  const onDragLeave: EventHandle = e => {
    // Only end the drag when the pointer actually leaves the window; moving
    // outside the slider but still inside the page is a normal drag.
    if ('touches' in e) {
      return
    }
    if ((e as MouseEvent).relatedTarget === null) {
      onDragStop(e)
    }
  }

  const onWindowBlur: WindowEventHandler = () => {
    // The window lost focus mid-drag, so no mouseup will reach us.
    removeEventListener()
    onDragCancel?.()
  }

  const onDragStart: EventHandle = e => {
    removeEventListener()

    if (disabledDrag?.()) {
      return
    }
    updateOffset(e)
    document.addEventListener('mousemove', onDragMove)
    document.addEventListener('mouseup', onDragStop)
    document.addEventListener('mouseleave', onDragLeave)
    window.addEventListener('blur', onWindowBlur)
    // Browsers treat document-level touch listeners as passive by default,
    // which makes preventDefault() a no-op and lets the page scroll during a
    // drag. The listener only exists while a drag is in progress, so opting
    // out of passive costs nothing for normal scrolling.
    document.addEventListener('touchmove', onDragMove, { passive: false })
    document.addEventListener('touchend', onDragStop)
    document.addEventListener('touchcancel', onDragStop)
    mouseMoveHandler = onDragMove
    mouseUpHandler = onDragStop
    leaveHandler = onDragLeave
    blurHandler = onWindowBlur
  }

  return [offsetValue, onDragStart]
}

export default useColorDrag
