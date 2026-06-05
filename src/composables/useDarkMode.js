import { ref, watch } from 'vue'

const STORAGE_KEY = 'dark-mode'

/**
 * Initialize from localStorage at MODULE LOAD time.
 * Runs before any Vue component mounts — no flash, no onMounted dependency.
 * The blocking <script> in index.html already set the <html> class;
 * this syncs the reactive ref to match.
 */
let initialDark = false
try {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored !== null) {
    initialDark = JSON.parse(stored) === true
  }
} catch (e) {
  // localStorage unavailable or corrupted — stay light
}

/**
 * Module-level reactive state.
 * isDark.value is the SINGLE SOURCE OF TRUTH.
 * The watch below syncs DOM + localStorage whenever it changes.
 * Never manipulate DOM or localStorage directly — always go through isDark.value.
 */
const isDark = ref(initialDark)

function syncDOM(value) {
  if (value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
}

// Reactive bridge: when isDark changes → DOM + localStorage follows automatically
watch(isDark, (value) => {
  syncDOM(value)
})

export function useDarkMode() {
  /**
   * Flip the current state.
   * Mutates isDark.value → the watch picks it up and syncs DOM + localStorage.
   */
  function toggle() {
    isDark.value = !isDark.value
  }

  return {
    isDark,
    toggle,
  }
}
