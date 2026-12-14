import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

// Floating tool icons that dodge the cursor and can be dragged. Add or remove icons in the properties panel.
export default function SoftwarePlayground(props: any) {
    const { icons, size, repel } = props
    const box = React.useRef<HTMLDivElement>(null)
    const els = React.useRef<any[]>([])
    const st = React.useRef<any[]>([])
    React.useEffect(() => {
        const b = box.current!
        let raf = 0, mx = -9999, my = -9999
        const calm = window.matchMedia("(prefers-reduced-motion:reduce)").matches
        const layout = () => {
            const w = b.clientWidth, h = b.clientHeight
            icons.forEach((_: any, i: number) => {
                const s = (st.current[i] = st.current[i] || { x: 0, y: 0, vx: 0, vy: 0, drag: false, fx: (i + 0.5) / icons.length, fy: i % 2 ? 0.66 : 0.3 })
                s.hx = s.fx * w; s.hy = s.fy * h
                if (!s.init) { s.x = s.hx; s.y = s.hy; s.init = true }
            })
        }
        layout()
        const ro = new ResizeObserver(layout); ro.observe(b)
        const pm = (e: any) => { if (e.pointerType !== "mouse") return; const r = b.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top }
        const leave = () => { mx = -9999 }
        b.addEventListener("pointermove", pm); b.addEventListener("pointerleave", leave)
        const tick = () => {
            st.current.forEach((s, i) => {
                const el = els.current[i]; if (!el) return
                if (!s.drag && !calm) {
                    const dx = s.x - mx, dy = s.y - my, d = Math.hypot(dx, dy) || 1
                    if (d < repel) { const f = ((repel - d) / repel) * 2.6; s.vx += (dx / d) * f; s.vy += (dy / d) * f }
                    s.vx += (s.hx - s.x) * 0.035; s.vy += (s.hy - s.y) * 0.035
                    s.vx *= 0.83; s.vy *= 0.83; s.x += s.vx; s.y += s.vy
                }
                el.style.transform = `translate(${s.x}px,${s.y}px) translate(-50%,-50%)`
            })
            raf = requestAnimationFrame(tick)
        }
        tick()
        return () => { cancelAnimationFrame(raf); ro.disconnect(); b.removeEventListener("pointermove", pm); b.removeEventListener("pointerleave", leave) }
    }, [icons.length, repel])
    const down = (i: number) => (e: any) => {
        const s = st.current[i], r = box.current!.getBoundingClientRect()
        s.drag = true
        const mv = (ev: any) => { s.x = Math.max(0, Math.min(r.width, ev.clientX - r.left)); s.y = Math.max(0, Math.min(r.height, ev.clientY - r.top)); s.vx = s.vy = 0 }
        const up = () => { s.drag = false; s.hx = s.x; s.hy = s.y; window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up) }
        window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up)
    }
    return (
        <div ref={box} style={{ position: "relative", width: "100%", height: "100%", minHeight: 260 }}>
            {icons.map((ic: any, i: number) => (
                <div key={i} ref={(el) => { els.current[i] = el }} onPointerDown={down(i)} aria-label={ic.name}
                    style={{ position: "absolute", left: 0, top: 0, touchAction: "none", cursor: "grab", userSelect: "none" }}>
                    <div style={{ width: size, height: size, borderRadius: size * 0.25, background: ic.color, color: ic.textColor, display: "grid", placeItems: "center", font: `700 ${size * 0.4}px sans-serif`, overflow: "hidden", animation: `asbob 3.4s ease-in-out ${-i * 0.45}s infinite` }}>
                        {ic.image && ic.image.src ? <img src={ic.image.src} alt={ic.name} draggable={false} style={{ width: "100%", height: "100%", objectFit: "contain" }} /> : (ic.name || "").slice(0, 2)}
                    </div>
                </div>
            ))}
            <style>{`@keyframes asbob{50%{transform:translateY(-6px) rotate(-4deg)}}`}</style>
        </div>
    )
}
const mk = (name: string, color: string, textColor: string) => ({ name, color, textColor })
SoftwarePlayground.defaultProps = { size: 76, repel: 150, icons: [mk("Ai", "#330000", "#ff9a00"), mk("Ps", "#001e36", "#31a8ff"), mk("Ae", "#00005b", "#9999ff"), mk("Id", "#49021f", "#ff3366"), mk("Fg", "#1e1e1e", "#ffffff")] }
addPropertyControls(SoftwarePlayground, {
    size: { type: ControlType.Number, title: "Icon size", defaultValue: 76, min: 40, max: 140 },
    repel: { type: ControlType.Number, title: "Repel radius", defaultValue: 150, min: 0, max: 300 },
    icons: {
        type: ControlType.Array, title: "Icons",
        control: { type: ControlType.Object, controls: {
            name: { type: ControlType.String, title: "Name" },
            image: { type: ControlType.ResponsiveImage, title: "Icon image" },
            color: { type: ControlType.Color, title: "Tile color", defaultValue: "#222222" },
            textColor: { type: ControlType.Color, title: "Text color", defaultValue: "#ffffff" },
        } },
    },
})
