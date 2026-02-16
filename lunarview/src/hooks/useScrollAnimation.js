import { useEffect, useRef } from 'react'

/**
 * Custom hook to trigger animation when element scrolls into view
 * @param {Object} options - Intersection Observer options
 * @returns {Object} - ref to attach to animated element
 */
export const useScrollAnimation = (options = {}) => {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const defaultOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
      ...options
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Add the animation class when element enters viewport
          entry.target.classList.add('animate-in')
          // Optional: Stop observing after animation triggers
          // observer.unobserve(entry.target)
        } else {
          // Remove animation class when element leaves viewport (optional)
          entry.target.classList.remove('animate-in')
        }
      })
    }, defaultOptions)

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [options])

  return ref
}
