import { useRef } from "react";
import { motion } from "framer-motion";
import { useStickyNote } from "../../hooks/useStickyNotes";

export default function CardNote() {
  const boardRef = useRef(null);
  const { note, setText, moveBy } = useStickyNote("nota-unica");

  return (
    <div
      ref={boardRef}
      style={{
        // position: "relative",
        width: 500,
        height: 500,
        background: "#0f0f16",
        overflow: "hidden",
      }}
    >
      <motion.div
        drag
        dragMomentum={false}
        initial={false}
        // dragConstraints={boardRef}
        onDragEnd={(e, info) => {
          const { x: dx, y: dy } = info.offset;
          moveBy(dx, dy);
        }}
        style={{
          // position: "absolute",
          x: note.x,
          y: note.y,
          width: 220,
          background: "#FFFA8B",
          borderRadius: 10,
          boxShadow: "0 8px 20px rgba(0,0,0,.25)",
          userSelect: "none",
        }}
      >
        <textarea
          value={note.text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Escribe aquí…"
          rows={6}
          style={{
            width: "100%",
            border: "none",
            outline: "none",
            background: "transparent",
            resize: "none",
            fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          }}
        />
      </motion.div>
    </div>
  );
}
