"use client";

import { CONFIG } from "@/lib/config";
import { Reveal, Section, SectionHeader } from "@/components/ui";

export function Hero() {
  const parts = CONFIG.codename.split(" ");
  const first = parts[0];
  const tail = parts.slice(1).join(" ");

  return (
    <section
      id="intro"
      className="section"
      style={{
        minHeight: "100svh",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        paddingTop: 120,
      }}
    >
      <div className="container">
        <Reveal>
          <span className="pill">
            <span className="dot" /> Πρόταση Συνεργασίας · Εμπιστευτικό
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="display mt-4">
            {first}
            {tail && (
              <>
                <br />
                <span className="grad">{tail}</span>
              </>
            )}
          </h1>
        </Reveal>

        <Reveal delay={150}>
          <div className="rule-grad mx-auto mt-4" />
        </Reveal>

        <Reveal delay={200}>
          <p className="lead mx-auto mt-4" style={{ textAlign: "center" }}>
            Πλατφόρμα σύγκρισης τιμών ρεύματος και διαχείρισης αιτήσεων
            <br />
            για {CONFIG.client}
          </p>
        </Reveal>

        <Reveal delay={280}>
          <div
            className="row mt-6"
            style={{ justifyContent: "center", color: "var(--muted)", fontSize: "0.9rem" }}
          >
            <span>
              Προετοιμάστηκε για <strong style={{ color: "var(--ink)" }}>{CONFIG.client}</strong>
            </span>
            <span className="dim">|</span>
            <span>{CONFIG.preparedDate}</span>
            <span className="dim">|</span>
            <span>
              Παράδοση <strong style={{ color: "var(--ink)" }}>{CONFIG.deliveryDate}</strong>
            </span>
          </div>
        </Reveal>

        <Reveal delay={340}>
          <div className="mt-6" style={{ fontWeight: 700, letterSpacing: "0.02em", color: "var(--faint)" }}>
            {CONFIG.studio}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const GROUPS = [
  {
    num: "01",
    title: "Ανάλυση",
    items: ["Η αφετηρία", "Η λύση"],
  },
  {
    num: "02",
    title: "Η Πρόταση",
    items: [
      "Μηχανή σύγκρισης",
      "Δικαιολογητικά & διαχείριση",
      "Προαιρετικές προσθήκες",
      "Τεχνολογία & αρχιτεκτονική",
      "Δομή πλατφόρμας",
    ],
  },
  {
    num: "03",
    title: "Υλοποίηση",
    items: ["Χρονοδιάγραμμα", "Επένδυση", "Παράδοση", "Επόμενα βήματα"],
  },
];

export function Contents() {
  return (
    <Section id="contents">
      <SectionHeader eyebrow="Περιεχόμενα" title="Τι θα δείτε" />
      <div className="grid grid-3">
        {GROUPS.map((g, i) => (
          <Reveal key={g.num} className="card" delay={i * 80}>
            <div className="num">{g.num}</div>
            <h3 className="h3 mt-2">{g.title}</h3>
            <ul className="blist mt-3">
              {g.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
