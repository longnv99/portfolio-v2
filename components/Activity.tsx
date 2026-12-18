'use client'
import { useEffect, useState } from 'react'
import type { ComponentType } from 'react'
import { observeEntrances } from '@/lib/entrance'
import { watchNavigation } from '@/lib/navigation'
import { exploreWorkshop } from '@/lib/workshop'
import { monitorFrames } from '@/lib/motion'

export function Activity() {
  const [Companion, load] = useState<ComponentType | null>(null)
  useEffect(watchNavigation, [])
  useEffect(monitorFrames, [])
  useEffect(exploreWorkshop, [])
  useEffect(observeEntrances, [])
  useEffect(() => {
    const root = document.documentElement
    const visibility = () => root.toggleAttribute('data-away', document.hidden)
    visibility()
    document.addEventListener('visibilitychange', visibility)
    // Native lazy loading can fetch every illustration on fast connections.
    // Reserve the exact boxes, then expose paintings just before their scene.
    const paintings = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-painted', '')
            paintings.unobserve(entry.target)
          }
      },
      { rootMargin: '250px' },
    )
    document.querySelectorAll('.vignette').forEach((el) => paintings.observe(el))
    function observeSections() {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const el = entry.target as HTMLElement
            el.dataset.visible = String(entry.isIntersecting)
            if (entry.isIntersecting && el.matches('.crossing')) {
              el.classList.add('arrived')
              observer.unobserve(el)
            }
          }
        },
        {
          rootMargin:
            '-' +
            parseFloat(getComputedStyle(document.querySelector('main')!).scrollMarginTop) +
            'px 0px 0px',
        },
      )
      document
        .querySelectorAll(
          '.scene,.card,.crossing,#github,footer,#contact,.hero,.notebook,.history,.tool-art,.trail,.sleepy,.eye,.calendar,.cover,.post',
        )
        .forEach((el) => observer.observe(el))
      return observer
    }
    let observer = observeSections()
    const breakpoint = matchMedia('(max-width:760px)')
    const reset = () => {
      observer.disconnect()
      observer = observeSections()
    }
    breakpoint.addEventListener('change', reset)
    return () => {
      paintings.disconnect()
      breakpoint.removeEventListener('change', reset)
      observer.disconnect()
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])
  useEffect(() => {
    if (Companion || !document.querySelector('.scene')) return
    const trigger = document.querySelector('.rule')!
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting || e.boundingClientRect.bottom < 0)) {
          observer.disconnect()
          import('./MiniBug').then((module) => load(() => module.MiniBug))
        }
      },
      { rootMargin: '300px' },
    )
    const start = () => observer.observe(trigger)
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start)
    return () => {
      observer.disconnect()
      window.removeEventListener('load', start)
    }
  }, [Companion])
  return Companion ? <Companion /> : null
}
