/**
 * v-reveal — adds a reveal-on-scroll animation to any element.
 * Adds `.reveal-visible` when the element enters the viewport.
 */
export default {
  mounted(el, binding) {
    const baseClass = el.classList.contains('reveal') ? '' : 'reveal'
    if (baseClass) el.classList.add(baseClass)

    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('reveal-visible')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('reveal-visible')
          observer.unobserve(el)
          el._revealObserver = null
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(el)
    el._revealObserver = observer
  },
  unmounted(el) {
    el._revealObserver?.disconnect()
  },
}