import { useEffect, useState } from 'react'

export default function CustomCursor() {
    const [pos, setPos] = useState({ x: -100, y: -100 })
    const [hovering, setHovering] = useState(false)

    useEffect(() => {
        const move = (e) => setPos({ x: e.clientX, y: e.clientY })
        const enter = () => setHovering(true)
        const leave = () => setHovering(false)

        window.addEventListener('mousemove', move)

        const addListeners = () => {
            document.querySelectorAll('a, button, [role="button"], input, textarea, select').forEach(el => {
                el.addEventListener('mouseenter', enter)
                el.addEventListener('mouseleave', leave)
            })
        }

        addListeners()
        const observer = new MutationObserver(addListeners)
        observer.observe(document.body, { childList: true, subtree: true })

        return () => {
            window.removeEventListener('mousemove', move)
            observer.disconnect()
        }
    }, [])

    // Hide on touch devices
    if ('ontouchstart' in window) return null

    return (
        <>
            {/* Outer ring */}
            <div
                className="pointer-events-none fixed z-[9999] rounded-full border border-gold/40 transition-all duration-300 ease-out hidden md:block"
                style={{
                    left: pos.x - (hovering ? 24 : 16),
                    top: pos.y - (hovering ? 24 : 16),
                    width: hovering ? 48 : 32,
                    height: hovering ? 48 : 32,
                    opacity: hovering ? 1 : 0.6,
                }}
            />
            {/* Inner dot */}
            <div
                className="pointer-events-none fixed z-[9999] rounded-full bg-gold transition-all duration-150 ease-out hidden md:block"
                style={{
                    left: pos.x - 2,
                    top: pos.y - 2,
                    width: 4,
                    height: 4,
                    opacity: hovering ? 0 : 1,
                }}
            />
        </>
    )
}
