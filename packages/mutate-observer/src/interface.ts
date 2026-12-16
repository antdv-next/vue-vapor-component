// ========================= Props =========================

export interface MutateObserverProps {
  options?: MutationObserverInit
}

// ========================= Emits =========================

export interface MutateObserverEmits {
  mutate: [mutations: MutationRecord[], observer: MutationObserver]
}
