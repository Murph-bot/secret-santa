"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { decodeToken } from "@/lib/draw";

function Reveal() {
  const token = useSearchParams().get("t") ?? "";
  const [open, setOpen] = useState(false);

  let receiver: string | null = null;
  let error: string | null = null;
  try {
    receiver = decodeToken(token).r;
  } catch {
    error = "Invalid link";
  }

  if (error) return <p style={{ color: "var(--accent)" }}>{error}</p>;

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        style={{
          font: "600 14px var(--f2)",
          padding: "10px 20px",
          background: "var(--accent)",
          color: "#fff",
          border: "none",
          cursor: "pointer",
        }}
      >
        Show my assignment
      </button>
    );
  }

  return (
    <div>
      <p style={{ font: "600 11px var(--f2)", letterSpacing: 2, textTransform: "uppercase", color: "var(--green)", margin: "0 0 4px" }}>
        You are Santa for
      </p>
      <p style={{ font: "800 40px/1 var(--f1)", margin: 0 }}>{receiver}</p>
    </div>
  );
}

export default function RevealPage() {
  return (
    <main style={{ maxWidth: 720, margin: "40px auto", padding: 24, fontFamily: "var(--f2)" }}>
      <h1 style={{ font: "800 24px/1 var(--f1)", borderBottom: "1px solid var(--line)", paddingBottom: 12 }}>
        🎁 Your Secret Santa assignment
      </h1>
      <div style={{ marginTop: 32, minHeight: 100 }}>
        <Suspense fallback={<p>Loading…</p>}>
          <Reveal />
        </Suspense>
      </div>
    </main>
  );
}
