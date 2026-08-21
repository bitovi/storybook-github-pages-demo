<script setup lang="ts">
import { computed, ref } from 'vue'

export interface CaseItem {
  number: number | string
  title: string
}

const props = withDefaults(defineProps<{
  cases: CaseItem[]
  initialSearch?: string
}>(), {
  initialSearch: '',
})

const search = ref(props.initialSearch)

const filteredCases = computed(() => {
  const query = search.value.trim().toLowerCase()

  if (!query) {
    return props.cases
  }

  return props.cases.filter(({ title, number }) => {
    return title.toLowerCase().includes(query) || String(number).toLowerCase().includes(query)
  })
})
</script>

<template>
  <section class="case-list">
    <label class="body-2 case-list__label" for="case-search">Search cases</label>
    <input
      id="case-search"
      v-model="search"
      class="case-list__input"
      type="text"
      placeholder="Search by title or case number"
    />

    <p class="body-2 case-list__results">{{ filteredCases.length }} of {{ cases.length }} cases</p>

    <ul v-if="filteredCases.length" class="case-list__items">
      <li v-for="caseItem in filteredCases" :key="caseItem.number" class="case-list__item">
        <p class="heading-6">{{ caseItem.title }}</p>
        <p class="body-2">Case #{{ caseItem.number }}</p>
      </li>
    </ul>

    <p v-else class="body-1 case-list__empty">No cases found.</p>
  </section>
</template>

<style scoped>
.case-list {
  display: grid;
  gap: 1rem;
  max-width: 42rem;
}

.case-list__label,
.case-list__results {
  color: var(--base-500);
}

.case-list__input {
  width: 100%;
}

.case-list__items {
  display: grid;
  gap: 0.75rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.case-list__item {
  background: var(--base-100);
  border: 1px solid var(--base-200);
  border-radius: var(--radius-md);
  padding: 1rem;
}

.case-list__empty {
  margin: 0;
}
</style>
