import './style.css'

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    }
  })

  for (const section of document.querySelectorAll('.section')) {
    if (section.getBoundingClientRect().top >= window.innerHeight) {
      observer.observe(section)
    }
  }
}
