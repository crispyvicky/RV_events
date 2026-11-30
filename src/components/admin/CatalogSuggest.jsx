"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

/** Searchable catalog picker — dropdown portals above clipped parents. */
export default function CatalogSuggest({
  options = [],
  value = "",
  onSelect,
  placeholder = "Select item from catalog…",
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(value || "");
  const [coords, setCoords] = useState(null);
  const [mounted, setMounted] = useState(false);
  const rootRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setQuery(value || "");
  }, [value]);

  function updateCoords() {
    const el = inputRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUp = spaceBelow < 240 && rect.top > spaceBelow;
    setCoords({
      left: rect.left,
      width: rect.width,
      top: openUp ? undefined : rect.bottom + 4,
      bottom: openUp ? window.innerHeight - rect.top + 4 : undefined,
      maxHeight: Math.min(224, openUp ? rect.top - 16 : spaceBelow - 16),
    });
  }

  const filtered = useMemo(() => filteredSafe(options, query), [options, query]);

  useLayoutEffect(() => {
    if (!open) return;
    updateCoords();
    function onScrollOrResize() {
      updateCoords();
    }
    window.addEventListener("resize", onScrollOrResize);
    window.addEventListener("scroll", onScrollOrResize, true);
    return () => {
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("scroll", onScrollOrResize, true);
    };
  }, [open, filtered.length, query]);

  useEffect(() => {
    if (!open) return;
    function onDoc(e) {
      const t = e.target;
      if (rootRef.current?.contains(t) || listRef.current?.contains(t)) return;
      setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  function choose(item) {
    setQuery(item.label);
    setOpen(false);
    onSelect?.(item);
  }

  function commitCustom() {
    const text = query.trim();
    if (!text) return;
    onSelect?.({ label: text, description: text, unit: undefined, rate: undefined, custom: true });
    setOpen(false);
  }

  const menu =
    open &&
    coords &&
    mounted &&
    createPortal(
      <ul
        ref={listRef}
        style={{
          position: "fixed",
          left: coords.left,
          width: coords.width,
          top: coords.top,
          bottom: coords.bottom,
          maxHeight: coords.maxHeight,
          zIndex: 9999,
        }}
        className="overflow-auto rounded-lg border border-zinc-200 bg-white py-1 shadow-xl"
      >
        {filtered.map((item) => (
          <li key={item.label}>
            <button
              type="button"
              className="flex w-full flex-col items-start px-3 py-2 text-left text-sm hover:bg-zinc-50"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(item)}
            >
              <span className="font-medium text-zinc-900">{item.label}</span>
              <span className="text-[11px] text-zinc-500">
                {item.unit || "package"} · ₹{(item.rate || 0).toLocaleString("en-IN")}
              </span>
            </button>
          </li>
        ))}
        {filtered.length === 0 && query.trim() && (
          <li>
            <button
              type="button"
              className="w-full px-3 py-2 text-left text-sm text-blue-700 hover:bg-blue-50"
              onMouseDown={(e) => e.preventDefault()}
              onClick={commitCustom}
            >
              + Use custom “{query.trim()}”
            </button>
          </li>
        )}
        {filtered.length === 0 && !query.trim() && (
          <li className="px-3 py-2 text-sm italic text-zinc-400">
            No catalog items for this event type.
          </li>
        )}
        {query.trim() &&
          filtered.length > 0 &&
          !filtered.some((o) => o.label.toLowerCase() === query.trim().toLowerCase()) && (
            <li className="border-t border-zinc-100">
              <button
                type="button"
                className="w-full px-3 py-2 text-left text-sm text-blue-700 hover:bg-blue-50"
                onMouseDown={(e) => e.preventDefault()}
                onClick={commitCustom}
              >
                + Use custom “{query.trim()}”
              </button>
            </li>
          )}
      </ul>,
      document.body
    );

  return (
    <div className="relative" ref={rootRef}>
      <input
        ref={inputRef}
        className="admin-input pr-8"
        value={query}
        placeholder={placeholder}
        autoComplete="off"
        onFocus={() => {
          setOpen(true);
          requestAnimationFrame(updateCoords);
        }}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            const exact = filtered.find(
              (o) => o.label.toLowerCase() === query.trim().toLowerCase()
            );
            if (exact) choose(exact);
            else commitCustom();
          } else if (e.key === "Escape") {
            setOpen(false);
          }
        }}
        required
      />
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400">
        ▾
      </span>
      {menu}
    </div>
  );
}

function filteredSafe(options, query) {
  const q = query.trim().toLowerCase();
  if (!q) return options;
  return options.filter((o) => o.label.toLowerCase().includes(q));
}
