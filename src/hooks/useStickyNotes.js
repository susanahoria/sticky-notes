// useStickyNote.js
import { useEffect, useState } from "react";

export function useStickyNote(storageKey = "nota-unica") {
  const [note, setNote] = useState(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : { text: "", x: 0, y: 0 };
    } catch {
      return { text: "", x: 0, y: 0 };
    }
  });

  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(note)); } catch {}
  }, [note, storageKey]);

  const setText = (text) => setNote(n => ({ ...n, text }));
  // importante: actualización funcional para evitar valores viejos
  const moveBy = (dx, dy) => setNote(n => ({ ...n, x: n.x + dx, y: n.y + dy }));

  return { note, setText, moveBy };
}
