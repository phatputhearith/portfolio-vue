import { ref } from 'vue'

/**
 * Copy-to-clipboard composable with per-card feedback + global toast.
 * Falls back to a hidden textarea for non-secure contexts.
 */
const toasted = ref(false)
let toastTimer

export function useClipboard() {
  const copiedKey = ref(null)

  async function writeText(text) {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return
    }
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
  }

  async function copy(text, key) {
    try {
      await writeText(text)
      copiedKey.value = key
      toast()
      setTimeout(() => {
        if (copiedKey.value === key) copiedKey.value = null
      }, 1600)
    } catch (e) {
      console.error('Copy failed', e)
    }
  }

  function toast() {
    toasted.value = false
    requestAnimationFrame(() => {
      toasted.value = true
      clearTimeout(toastTimer)
      toastTimer = setTimeout(() => {
        toasted.value = false
      }, 2200)
    })
  }

  return { copiedKey, toasted, copy }
}