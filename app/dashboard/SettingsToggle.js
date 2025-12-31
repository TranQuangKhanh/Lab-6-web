"use client";

import { useState } from "react";

export default function SettingsToggle() {
  const [dark, setDark] = useState(false);
  return (
    <div style={{ padding: 12 }}>
      <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <input
          type="checkbox"
          checked={dark}
          onChange={(e) => setDark(e.target.checked)}
        />
        <span>{dark ? "Dark mode" : "Light mode"}</span>
      </label>
      <div
        style={{
          marginTop: 12,
          padding: 12,
          background: dark ? "#222" : "#fff",
          color: dark ? "#fff" : "#000",
          border: "1px solid #ddd",
        }}
      >
        This panel reflects the selected theme (client-side).
      </div>
    </div>
  );
}
