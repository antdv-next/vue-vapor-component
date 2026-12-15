import type { ComputedRef, InjectionKey } from 'vue'

import type { DataNode, TreeContextProps } from './interface'

import { computed, inject, provide, toValue } from 'vue'

export interface UnstableContextValue {
  nodeDisabled?: (n: DataNode) => boolean
}

export const TreeContextKey: InjectionKey<TreeContextProps<any>> =
  Symbol('TreeContext')

/** Internal usage, safe to remove. Do not use in prod */
export const UnstableContextKey: InjectionKey<UnstableContextValue> = Symbol(
  'UnstableTreeContext',
)

/**
 * Read the tree context.
 *
 * Kept callable with no injection (returns `null`) so it stays usable outside a
 * tree, while returning the same plain `reactive` object shape as the vdom source.
 */
export function useTreeContext(
  fallback: TreeContextProps<any> | null = null,
): TreeContextProps<any> | null {
  return inject(TreeContextKey, fallback)
}

export function provideTreeContext(value: TreeContextProps<any>) {
  provide(TreeContextKey, value)
}

/**
 * Vapor parity shim for consumers that still inject a `ComputedRef`.
 * Prefer {@link useTreeContext}.
 */
export function useComputedTreeContext(): ComputedRef<TreeContextProps<any> | null> {
  const ctx = useTreeContext()
  return computed(() => toValue(ctx) as TreeContextProps<any> | null)
}

export function useUnstableContext(): UnstableContextValue | null {
  return inject(UnstableContextKey, null)
}
