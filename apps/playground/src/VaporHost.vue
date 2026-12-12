<script setup vapor lang="ts">
  import { computed } from 'vue'
  import { useRoute } from 'vue-router'
  import { RouterView } from 'vue-router/experimental/vapor'

  import VaporIntro from './components/VaporIntro.vue'

  defineOptions({ name: 'VaporHost' })

  // `useRoute()` returns the reactive route object (not a ref).
  const route = useRoute()

  // Demo routes are literal paths without dynamic segments, so the component and
  // case names come from `meta` (set in `demo-manifest.ts`). `/` has no meta and
  // therefore shows the intro. Reading `meta` here re-renders on every navigation
  // because `route` itself is reactive.
  const component = computed(() => route.meta.component as string | undefined)
  const caseName = computed(() => route.meta.case as string | undefined)
  const hasDemo = computed(() => !!component.value)
</script>

<template>
  <div class="vapor-host">
    <VaporIntro v-if="!hasDemo" />
    <template v-else>
      <h4 class="vapor-title">
        vapor mode — {{ component }} / {{ caseName }}
      </h4>

      <RouterView name="vapor" />
    </template>
  </div>
</template>

<style scoped>
  .vapor-host {
    height: 100vh;
    padding: 16px;
    overflow-y: auto;
  }
  .vapor-title {
    margin: 0 0 16px 0;
    font-size: 14px;
    color: #666;
  }
</style>
