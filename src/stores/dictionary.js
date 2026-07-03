import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useDictionaryStore = defineStore('dictionary', () => {
  const index = ref(null)
  const activeLetter = ref(null)
  const query = ref('')
  const mode = ref('browse')

  function setIndex(value) {
    index.value = value
  }

  function setActiveLetter(letter) {
    activeLetter.value = letter
  }

  function setQuery(value) {
    query.value = value
  }

  function setMode(value) {
    mode.value = value
  }

  return {
    index,
    activeLetter,
    query,
    mode,
    setIndex,
    setActiveLetter,
    setQuery,
    setMode,
  }
})
