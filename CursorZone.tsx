import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

// Wrap a project card in this. Bind "Color" to the project's Cursor color field in the CMS.
export default function CursorZone(props: any) {
    const { content, color, label, style } = props
    const emit = (d: any) => window.dispatchEvent(new CustomEvent("as-cursor", { detail: d }))
    return (
        <div style={{ ...style, width: "100%", height: "100%" }}
            onMouseEnter={() => emit({ on: true, color, label })}
            onMouseLeave={() => emit({ on: false })}>
            {content}
        </div>
    )
}
CursorZone.defaultProps = { color: "#a80f1f", label: "View" }
addPropertyControls(CursorZone, {
    content: { type: ControlType.ComponentInstance, title: "Content" },
    color: { type: ControlType.Color, title: "Cursor color", defaultValue: "#a80f1f" },
    label: { type: ControlType.String, title: "Label", defaultValue: "View" },
})
