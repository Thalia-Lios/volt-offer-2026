"use client";

import { useState } from "react";
import { CONFIG } from "@/lib/config";
import { Icon } from "@/components/ui";

export function Gate({ onUnlock }: { onUnlock: () => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (value.trim().toLowerCase() === CONFIG.gatePassword.toLowerCase()) {
      onUnlock();
    } else {
      setError(true);
    }
  }

  return (
    <div className="gate">
      <form className="gate-card" onSubmit={submit}>
        <div className="gate-icon">
          <Icon name="lock" size={24} />
        </div>
        <h1>Εμπιστευτικό Έγγραφο</h1>
        <p className="sub">
          {CONFIG.codename} · Πρόταση για {CONFIG.client}
        </p>
        <input
          className={`input ${error ? "err" : ""}`}
          type="password"
          placeholder="Κωδικός πρόσβασης"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setError(false);
          }}
          autoFocus
          aria-label="Κωδικός πρόσβασης"
        />
        <button className="btn-grad mt-2" type="submit" style={{ width: "100%" }}>
          Είσοδος
        </button>
        {error && (
          <p className="sub mt-2" style={{ color: "#dc2626", marginBottom: 0 }}>
            Λανθασμένος κωδικός. Δοκιμάστε ξανά.
          </p>
        )}
        <p className="gate-foot">
          Το παρόν έγγραφο είναι εμπιστευτικό και προορίζεται αποκλειστικά για{" "}
          {CONFIG.client}.
          <br />
          {CONFIG.studio} © {CONFIG.year}
        </p>
      </form>
    </div>
  );
}
