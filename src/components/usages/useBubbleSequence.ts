import { useEffect, useRef, type RefObject } from 'react'
import { prefersReducedMotion, wait } from '../../lib/motion'

const DOT = 'size-[7px] rounded-full bg-current opacity-[.45] animate-dot'
const DOT_DELAYS = ['', '[animation-delay:.14s]', '[animation-delay:.28s]']

/**
 * Les bulles d'une conversation apparaissent l'une après l'autre : trois points,
 * la bulle s'ouvre, puis le texte se dévoile mot à mot. Se lance quand la conversation
 * devient visible, et à nouveau quand le pointeur survole la carte.
 */
export function useBubbleSequence(crop: RefObject<HTMLElement | null>) {
  const alive = useRef(true)

  useEffect(() => {
    const element = crop.current
    if (!element || prefersReducedMotion()) return
    alive.current = true
    const article = element.closest('article')
    const bubbles = [...element.querySelectorAll<HTMLElement>('[data-bubble]')]
    let busy = false

    const hide = () => bubbles.forEach((b) => (b.style.visibility = 'hidden'))
    hide()

    const show = async (b: HTMLElement) => {
      const text = b.firstElementChild as HTMLElement
      const time = b.lastElementChild as HTMLElement
      const words = [...text.querySelectorAll<HTMLElement>('[data-word]')]
      const width = b.offsetWidth
      const height = b.offsetHeight
      const row = b.parentElement!
      row.style.height = `${height}px`
      text.style.cssText = `display:block;position:absolute;left:9px;top:6px;width:${width - 18}px`
      time.style.opacity = '0'
      words.forEach((w) => (w.style.opacity = '0'))
      const dots = document.createElement('span')
      dots.className = 'absolute bottom-3.5 left-3.5 flex gap-[5px]'
      dots.innerHTML = DOT_DELAYS.map((delay) => `<s class="${DOT} ${delay}"></s>`).join('')
      b.append(dots)
      b.style.cssText = 'width:58px;height:35px;visibility:visible'

      await b.animate(
        [
          { transform: 'scale(.3)', opacity: 0 },
          { transform: 'scale(1)', opacity: 1 },
        ],
        { duration: 300, easing: 'cubic-bezier(.2,1.3,.4,1)' },
      ).finished
      await wait(750)
      dots.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: 'forwards' })
      await b.animate(
        [
          { width: '58px', height: '35px' },
          { width: `${width}px`, height: '35px', offset: 0.55 },
          { width: `${width}px`, height: `${height}px` },
        ],
        { duration: 480, easing: 'cubic-bezier(.3,.8,.2,1)', fill: 'none' },
      ).finished
      b.style.cssText = `width:${width}px;height:${height}px;visibility:visible`
      dots.remove()
      words.forEach((w, i) => {
        w.style.opacity = ''
        w.animate(
          [
            { opacity: 0, transform: 'translateY(7px)', filter: 'blur(4px)' },
            { opacity: 1, transform: 'none', filter: 'blur(0)' },
          ],
          { duration: 340, delay: i * 55, easing: 'ease-out', fill: 'backwards' },
        )
      })
      await wait(200 + words.length * 55)
      time.style.opacity = ''
      time.animate([{ opacity: 0 }, { opacity: 0.65 }], { duration: 260 })
      await wait(260)
      text.style.cssText = ''
      b.style.cssText = ''
      row.style.height = ''
    }

    const run = async () => {
      if (busy) return
      busy = true
      hide()
      await wait(250)
      for (const b of bubbles) {
        if (!alive.current) return
        await show(b)
        await wait(450)
      }
      busy = false
    }

    const observer = new IntersectionObserver(
      ([entry], io) => {
        if (entry.isIntersecting) {
          io.disconnect()
          run()
        }
      },
      { threshold: 0.45 },
    )
    observer.observe(element)
    article?.addEventListener('pointerenter', run)
    return () => {
      alive.current = false
      observer.disconnect()
      article?.removeEventListener('pointerenter', run)
      bubbles.forEach((b) => b.removeAttribute('style'))
    }
  }, [crop])
}
