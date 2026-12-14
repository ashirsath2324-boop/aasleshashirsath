import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Place ONE of these at the top of every page (or in a shared layout).
export default function CustomCursor(props: any) {
    const { color, size, hoverSize } = props
    const dot = React.useRef<HTMLDivElement>(null)
    const [zone, setZone] = React.useState<any>(null)
    const onCanvas = RenderTarget.current() === RenderTarget.canvas
    React.useEffect(() => {
        if (onCanvas) return
        if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return
        let x = 0, y = 0, cx = 0, cy = 0, raf = 0
        const mv = (e: any) => { x = e.clientX; y = e.clientY }
        const z = (e: any) => setZone(e.detail.on ? e.detail : null)
        const tick = () => {
            cx += (x - cx) * 0.25; cy += (y - cy) * 0.25
            if (dot.current) dot.current.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`
            raf = requestAnimationFrame(tick)
        }
        window.addEventListener("pointermove", mv)
        window.addEventListener("as-cursor", z)
        tick()
        return () => { window.removeEventListener("pointermove", mv); window.removeEventListener("as-cursor", z); cancelAnimationFrame(raf) }
    }, [])
    if (onCanvas) return <div style={{ padding: 12, color: "#888", font: "12px sans-serif" }}>Custom cursor (shows on the live site)</div>
    const s = zone ? hoverSize : size
    return (
        <div ref={dot} style={{ position: "fixed", left: 0, top: 0, zIndex: 9999, pointerEvents: "none" }}>
            <div style={{ width: s, height: s, borderRadius: "50%", background: zone ? zone.color : color, display: "grid", placeItems: "center", color: "#fff", font: "700 12px sans-serif", transition: "width .3s cubic-bezier(.34,1.56,.64,1),height .3s cubic-bezier(.34,1.56,.64,1),background .3s" }}>
                {zone ? zone.label : ""}
            </div>
        </div>
    )
}
CustomCursor.defaultProps = { color: "#d01a2e", size: 18, hoverSize: 80 }
addPropertyControls(CustomCursor, {
    color: { type: ControlType.Color, title: "Color", defaultValue: "#d01a2e" },
    size: { type: ControlType.Number, title: "Size", defaultValue: 18, min: 6, max: 60 },
    hoverSize: { type: ControlType.Number, title: "Hover size", defaultValue: 80, min: 30, max: 160 },
})
