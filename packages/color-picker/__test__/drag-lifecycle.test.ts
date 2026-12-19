import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vite-plus/test'
import { h, nextTick, ref } from 'vue'

import ColorPicker from '../src'

function touchEvent(type: string, pageX?: number, pageY?: number) {
  const event = new Event(type, { bubbles: true, cancelable: true })
  if (pageX !== undefined) {
    Object.defineProperty(event, 'touches', { value: [{ pageX, pageY }] })
  }
  return event
}

function mouseEvent(type: string, pageX: number, pageY: number) {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true })
  Object.defineProperty(event, 'pageX', { value: pageX })
  Object.defineProperty(event, 'pageY', { value: pageY })
  return event
}

describe('color-picker drag lifecycle', () => {
  let rectSpy: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    rectSpy = vi
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockImplementation(
        () =>
          ({
            x: 0,
            y: 100,
            width: 100,
            height: 100,
            left: 0,
            top: 100,
            right: 100,
            bottom: 200,
          }) as DOMRect,
      )
  })

  afterEach(() => {
    rectSpy.mockRestore()
    document.body.innerHTML = ''
  })

  it.each(['mouse', 'touch'])(
    'stops an active %s drag when disabled and cancels pendingColor',
    async kind => {
      const onChange = vi.fn()
      const onChangeComplete = vi.fn()
      const disabled = ref(false)
      const wrapper = mount(
        () =>
          h(ColorPicker, {
            defaultValue: '#163cff',
            disabled: disabled.value,
            onChange,
            onChangeComplete,
          }),
        { attachTo: document.body },
      )
      const select = wrapper.find('.vc-color-picker-select').element
      const start = () => {
        select.dispatchEvent(
          kind === 'touch'
            ? touchEvent('touchstart', 10, 120)
            : mouseEvent('mousedown', 10, 120),
        )
      }
      const end = () =>
        document.dispatchEvent(
          kind === 'touch'
            ? touchEvent('touchend')
            : mouseEvent('mouseup', 0, 0),
        )

      start()
      await nextTick()
      expect(onChange).toHaveBeenCalled()

      disabled.value = true
      await nextTick()
      onChange.mockClear()

      const move =
        kind === 'touch'
          ? touchEvent('touchmove', 75, 175)
          : mouseEvent('mousemove', 75, 175)
      document.dispatchEvent(move)
      end()
      await nextTick()
      expect(move.defaultPrevented).toBe(false)
      expect(onChange).not.toHaveBeenCalled()
      expect(onChangeComplete).not.toHaveBeenCalled()

      disabled.value = false
      await nextTick()
      start()
      end()
      await nextTick()
      expect(onChange).toHaveBeenCalled()
      expect(onChangeComplete).toHaveBeenCalledTimes(1)
      wrapper.unmount()
    },
  )

  it.each(['disabled', 'touchcancel'])(
    'clears the pending color after %s before a new keyboard interaction',
    async cancellation => {
      const onChange = vi.fn()
      const onChangeComplete = vi.fn()
      const value = ref('#0000ff')
      const disabled = ref(false)
      const wrapper = mount(
        () =>
          h(ColorPicker, {
            value: value.value,
            disabled: disabled.value,
            onChange,
            onChangeComplete,
          }),
        { attachTo: document.body },
      )
      const select = wrapper.find('.vc-color-picker-select').element

      select.dispatchEvent(touchEvent('touchstart', 10, 150))
      document.dispatchEvent(touchEvent('touchmove', 10, 150))
      await nextTick()
      expect(onChange).toHaveBeenCalled()

      if (cancellation === 'disabled') {
        disabled.value = true
      } else {
        document.dispatchEvent(touchEvent('touchcancel'))
      }
      await nextTick()
      document.dispatchEvent(touchEvent('touchend'))
      await nextTick()
      expect(onChangeComplete).not.toHaveBeenCalled()

      disabled.value = false
      value.value = '#ff0000'
      await nextTick()
      onChange.mockClear()

      const saturation = document.querySelector<HTMLInputElement>(
        '.vc-color-picker-select input',
      )!
      saturation.dispatchEvent(
        new KeyboardEvent('keydown', {
          key: 'ArrowLeft',
          bubbles: true,
          cancelable: true,
        }),
      )
      await nextTick()
      expect(onChange).toHaveBeenCalledTimes(1)
      expect((onChange.mock.calls[0]![0] as any).toHsb().h).toBe(0)

      saturation.dispatchEvent(
        new KeyboardEvent('keyup', {
          key: 'ArrowLeft',
          bubbles: true,
          cancelable: true,
        }),
      )
      await nextTick()
      expect(onChangeComplete).toHaveBeenCalledTimes(1)
      expect((onChangeComplete.mock.calls[0]![0] as any).toHsb().h).toBe(0)
      wrapper.unmount()
    },
  )

  it('stops dragging on touch cancel without completing the change', async () => {
    const onChange = vi.fn()
    const onChangeComplete = vi.fn()
    const wrapper = mount(
      () =>
        h(ColorPicker, {
          defaultValue: '#163cff',
          onChange,
          onChangeComplete,
        }),
      { attachTo: document.body },
    )
    const select = wrapper.find('.vc-color-picker-select').element

    select.dispatchEvent(touchEvent('touchstart', 0, 175))
    document.dispatchEvent(touchEvent('touchmove', 0, 175))
    await nextTick()
    expect(onChange).toHaveBeenCalled()
    onChange.mockClear()

    document.dispatchEvent(touchEvent('touchcancel'))

    const outsideMove = touchEvent('touchmove', 25, 125)
    document.body.dispatchEvent(outsideMove)
    document.body.dispatchEvent(touchEvent('touchend'))
    await nextTick()
    expect(outsideMove.defaultPrevented).toBe(false)
    expect(onChange).not.toHaveBeenCalled()
    expect(onChangeComplete).not.toHaveBeenCalled()

    select.dispatchEvent(touchEvent('touchstart', 0, 150))
    document.dispatchEvent(touchEvent('touchmove', 0, 150))
    document.dispatchEvent(touchEvent('touchend'))
    await nextTick()
    expect(onChange).toHaveBeenCalled()
    expect(onChangeComplete).toHaveBeenCalledTimes(1)
    wrapper.unmount()
  })

  it('should follow a dynamic disabled prop when starting a drag', async () => {
    const onChange = vi.fn()
    const disabled = ref(true)
    const wrapper = mount(
      () =>
        h(ColorPicker, {
          defaultValue: '#163cff',
          disabled: disabled.value,
          onChange,
        }),
      { attachTo: document.body },
    )
    const select = wrapper.find('.vc-color-picker-select').element

    select.dispatchEvent(touchEvent('touchstart', 0, 175))
    document.dispatchEvent(touchEvent('touchend'))
    await nextTick()
    expect(onChange).not.toHaveBeenCalled()

    disabled.value = false
    await nextTick()
    select.dispatchEvent(touchEvent('touchstart', 0, 175))
    document.dispatchEvent(touchEvent('touchmove', 0, 150))
    document.dispatchEvent(touchEvent('touchend'))
    await nextTick()
    expect(onChange).toHaveBeenCalled()

    disabled.value = true
    await nextTick()
    onChange.mockClear()
    select.dispatchEvent(touchEvent('touchstart', 0, 125))
    document.dispatchEvent(touchEvent('touchmove', 0, 125))
    await nextTick()
    expect(onChange).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('completes on keyup with the latest keyboard value when parent lags', async () => {
    const onChange = vi.fn()
    const onChangeComplete = vi.fn()
    const wrapper = mount(
      () =>
        h(ColorPicker, {
          value: '#0000ff',
          onChange,
          onChangeComplete,
        }),
      { attachTo: document.body },
    )
    const saturation = document.querySelector<HTMLInputElement>(
      '.vc-color-picker-select input',
    )!
    saturation.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'ArrowRight',
        bubbles: true,
        cancelable: true,
      }),
    )
    await nextTick()
    saturation.dispatchEvent(
      new KeyboardEvent('keyup', {
        key: 'ArrowRight',
        bubbles: true,
        cancelable: true,
      }),
    )
    await nextTick()
    expect(onChangeComplete).toHaveBeenCalledTimes(1)
    expect((onChangeComplete.mock.calls[0]![0] as any).toHsb().s).toBeCloseTo(
      (onChange.mock.calls[0]![0] as any).toHsb().s,
    )
    wrapper.unmount()
  })
})
