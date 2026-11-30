"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/** Searchable catalog picker — pick a suggestion or type a custom description. */
export default function CatalogSuggest({
  options = [],
  value = "",
  onSelect,
  placeholder = "Select item from catalog…",
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(value || "");
  const rootRef = useRef(null);

  useEffect(() => {
    setQuery(value || "");
  }, [value]);

  useEffect(() => {
    function onDoc(e) {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query]);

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

  return (
    <div className="relative" ref={rootRef}>
      <input
        className="admin-input pr-8"
        value={query}
        placeholder={placeholder}
        autoComplete="off"
        onFocus={() => setOpen(true)}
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
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 text-xs">
        ▾
      </span>

      {open && (
        <ul className="absolute z-40 mt-1 max-h-56 w-full overflow-auto rounded-lg border border-zinc-200 bg-white py-1 shadow-lg">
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
            <li className="px-3 py-2 text-sm italic text-zinc-400">No catalog items for this event type.</li>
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
        </ul>
      )}
    </div>
  );
}
