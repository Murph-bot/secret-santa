"use client";

import { useMemo, useState } from "react";
import { assign, encodeToken } from "@/lib/draw";

export default function Home() {
  const [text, setText] = useState("");
  const [links, setLinks] = useState<{ name: string; url: string }[] | null>(null);

  const names = useMemo(
    () =>
      text
        .split("\n")
        .map((n) => n.trim())
        .filter(Boolean),
    [text]
  );

  const tooMany = names.length > 20;

  function draw() {
    if (names.length < 3 || tooMany) return;
    const m = assign(names);
    const origin = window.location.origin;
    setLinks(
      [...m.entries()].map(([giver, receiver]) => ({
        name: giver,
        url: `${origin}/reveal?t=${encodeToken(giver, receiver)}`,
      }))
    );
  }

  async function copyAll() {
    const lines = links!.map((l) => `${l.name}: ${l.url}`).join("\n");
    await navigator.clipboard.writeText(lines);
  }

  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "48px 24px", fontFamily: "var(--f2)" }}>
      <header style={{ borderBottom: "1px solid var(--line)", paddingBottom: 24, marginBottom: 24 }}>
        <p style={{ font: "600 11px var(--f2)", letterSpacing: 2, textTransform: "uppercase", color: "var(--green)", margin: 0 }}>
          December draw · no peeking
        </p>
        <h1 style={{ font: "800 48px/0.9 var(--f1)", margin: "12px 0 0" }}>
          Secret Santa<span style={{ color: "var(--accent)" }}>.</span>
        </h1>
        <p style={{ color: "var(--muted)", marginTop: 12, marginBottom: 0 }}>
          Enter one name per line, 3 to 20 people. Everyone draws someone else — guaranteed no self-draws.
        </p>
      </header>

      <textarea
        rows={12}
        style={{
          width: "100%",
          fontFamily: "var(--f2)",
          fontSize: 15,
          padding: 12,
          border: "1px solid var(--line)",
          borderRadius: 0,
          outline: "none",
        }}
        placeholder={"Alice\nBob\nChristina"}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          margin: "12px 0",
          font: "600 11px var(--f2)",
          letterSpacing: 1,
          textTransform: "uppercase",
          color: "var(--muted)",
        }}
      >
        <span>
          {names.length} {names.length === 1 ? "name" : "names"}
        </span>
        {tooMany && <span style={{ color: "var(--accent)" }}>max 20</span>}
        <span style={{ flex: 1, borderTop: "1px solid var(--track)" }} />
      </div>

      <button
        onClick={draw}
        disabled={names.length < 3 || tooMany}
        style={{
          font: "600 14px var(--f2)",
          padding: "10px 20px",
          background: "var(--green)",
          color: "#fff",
          border: "none",
          cursor: names.length >= 3 && !tooMany ? "pointer" : "not-allowed",
          opacity: names.length < 3 || tooMany ? 0.4 : 1,
        }}
      >
        Draw names 🎄
      </button>

      {links && (
        <section style={{ marginTop: 32 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "1px solid var(--line)", paddingBottom: 8 }}>
            <h2 style={{ font: "800 24px/1 var(--f1)", margin: 0 }}>The draw</h2>
            <button onClick={copyAll} style={{ font: "600 11px var(--f2)", background: "none", border: "1px solid var(--line)", padding: "6px 12px", cursor: "pointer", letterSpacing: 1, textTransform: "uppercase" }}>
              Copy all links
            </button>
          </div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {links.map((l, i) => (
              <li key={l.name} style={{ padding: "10px 0", borderBottom: "1px solid var(--track)" }}>
                <span style={{ font: "600 11px var(--f2)", color: "var(--muted)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>{" "}
                <strong style={{ fontFamily: "var(--f1)", fontSize: 15 }}>{l.name}</strong>
                <div>
                  <a href={l.url} style={{ fontSize: 12, wordBreak: "break-all" }}>{l.url}</a>
                </div>
              </li>
            ))}
          </ul>
          <p style={{ color: "var(--muted)", fontSize: 12, marginTop: 12 }}>
            Send each person their link. It shows only their own assignment.
          </p>
        </section>
      )}
    </main>
  );
}
