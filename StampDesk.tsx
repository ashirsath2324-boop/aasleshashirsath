import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

const POS = [[0.03, 0.04, -6], [0.2, 0.38, 5], [0.38, 0.02, -4], [0.55, 0.4, 7], [0.72, 0.03, -8], [0.86, 0.42, 4], [0.05, 0.62, 6], [0.36, 0.66, -5], [0.68, 0.68, 3]]

function Stamp({ s, w, uid }: any) {
    const m: any[] = []
    for (let k = 0; k < 8; k++) m.push(<circle key={"t" + k} cx={10 + 20 * k} cy={0} r={6} />, <circle key={"b" + k} cx={10 + 20 * k} cy={200} r={6} />)
    for (let k = 0; k < 10; k++) m.push(<circle key={"l" + k} cx={0} cy={10 + 20 * k} r={6} />, <circle key={"r" + k} cx={160} cy={10 + 20 * k} r={6} />)
    return (
        <svg viewBox="0 0 160 200" style={{ width: w, display: "block", filter: "drop-shadow(0 14px 16px rgba(0,0,0,.7))" }}>
            <defs><mask id={uid}><rect width="160" height="200" fill="#fff" /><g fill="#000">{m}</g></mask></defs>
            <rect width="160" height="200" fill="#f1e9da" mask={`url(#${uid})`} />
            <rect x="14" y="14" width="132" height="148" fill={s.color} />
            {s.image && s.image.src ? <image href={s.image.src} x="14" y="14" width="132" height="148" preserveAspectRatio="xMidYMid slice" /> : <text x="80" y="104" fontSize="56" textAnchor="middle" fill="#f1e9da" fontFamily="sans-serif" fontWeight="700">{(s.label || "").slice(0, 1)}</text>}
            <text x="80" y="182" fontSize="14" textAnchor="middle" fontFamily="Bricolage Grotesque,sans-serif" fontWeight="700" fill="#1c1a1b">{s.label}</text>
        </svg>
    )
}

// A desk of perforated stamps you can drag. Add stamps (image + label) in the properties panel.
export default function StampDesk(props: any) {
    const { stamps, stampWidth } = props
    const uid = React.useId().replace(/:/g, "")
    const [pos, setPos] = React.useState<any>({})
    const [zs, setZs] = React.useState<any>({})
    const z = React.useRef(10)
    const down = (i: number) => (e: any) => {
        const el = e.currentTarget as HTMLElement, box = el.parentElement!.getBoundingClientRect(), r = el.getBoundingClientRect()
        const ox = e.clientX - r.left, oy = e.clientY - r.top
        setZs((p: any) => ({ ...p, [i]: ++z.current }))
        const mv = (ev: any) => setPos((p: any) => ({ ...p, [i]: { x: Math.max(0, Math.min(box.width - r.width, ev.clientX - box.left - ox)), y: Math.max(0, Math.min(box.height - r.height, ev.clientY - box.top - oy)) } }))
        const up = () => { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up) }
        window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up)
    }
    return (
        <div style={{ position: "relative", width: "100%", height: "100%", minHeight: 420 }}>
            {stamps.map((s: any, i: number) => {
                const p = POS[i % POS.length], o = pos[i]
                return (
                    <div key={i} onPointerDown={down(i)} style={{ position: "absolute", left: o ? o.x : `${p[0] * 100}%`, top: o ? o.y : `${p[1] * 100}%`, rotate: `${p[2]}deg`, zIndex: zs[i] || 1, cursor: "grab", touchAction: "none", userSelect: "none" }}>
                        <Stamp s={s} w={stampWidth} uid={uid + i} />
                    </div>
                )
            })}
        </div>
    )
}
StampDesk.defaultProps = { stampWidth: 150, stamps: [{ label: "Dogs", color: "#8a6a4a" }, { label: "Playlists", color: "#a80f1f" }, { label: "Thrillers", color: "#2a2a2d" }] }
addPropertyControls(StampDesk, {
    stampWidth: { type: ControlType.Number, title: "Stamp width", defaultValue: 150, min: 80, max: 260 },
    stamps: {
        type: ControlType.Array, title: "Stamps",
        control: { type: ControlType.Object, controls: {
            label: { type: ControlType.String, title: "Label" },
            image: { type: ControlType.ResponsiveImage, title: "Illustration" },
            color: { type: ControlType.Color, title: "Background", defaultValue: "#a80f1f" },
        } },
    },
})
