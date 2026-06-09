"use client";

import { Reveal, Section, SectionHeader } from "@/components/ui";

const TECH = [
  {
    t: "Frontend",
    s: "Next.js · React 19",
    d: "Server Side Rendering για μέγιστη ταχύτητα και SEO, με σύγχρονο διαδραστικό περιβάλλον.",
    tags: ["Next.js (App Router)", "React 19", "TypeScript", "Tailwind CSS"],
  },
  {
    t: "Backend & Δεδομένα",
    s: "Supabase",
    d: "Βάση δεδομένων, αυθεντικοποίηση και ασφαλής αποθήκευση εγγράφων σε μία υποδομή.",
    tags: ["Postgres", "Auth", "Storage", "Row Level Security"],
  },
  {
    t: "Φιλοξενία & Υποδομή",
    s: "Vercel",
    d: "Παγκόσμιο δίκτυο Edge με αυτόματες δημοσιεύσεις και υψηλή διαθεσιμότητα.",
    tags: ["Edge CDN", "CI/CD", "Preview Deployments", "SSL & DDoS"],
  },
  {
    t: "Επιδόσεις",
    s: "95+ Lighthouse",
    d: "Στατική και δυναμική παραγωγή, βελτιστοποίηση εικόνων και άριστα Core Web Vitals.",
    tags: ["SSG / SSR", "Image Optimization", "Core Web Vitals", "Lazy Loading"],
  },
  {
    t: "Ασφάλεια & GDPR",
    s: "Compliant",
    d: "Πλήρης συμμόρφωση, ασφαλείς φόρμες και προστασία προσωπικών δεδομένων.",
    tags: ["Κρυπτογράφηση", "Συγκατάθεση Cookies", "Secure Headers", "Backups"],
  },
  {
    t: "Ενσωματώσεις",
    s: "Email · Analytics",
    d: "Ειδοποιήσεις, στατιστικά και προαιρετικά αυτόματη άντληση δεδομένων.",
    tags: ["Email", "Google Analytics 4", "Cron (προαιρετικό)", "CRM (προαιρετικό)"],
  },
];

export function Technology() {
  return (
    <Section id="technology">
      <SectionHeader
        eyebrow="Τεχνολογία"
        title="Χτισμένο σε τεχνολογία αιχμής"
        lead="Next.js, Vercel και Supabase: μια σύγχρονη, αξιόπιστη στοίβα (Tech Stack) που εξασφαλίζει ταχύτητα, ασφάλεια και εύκολη συντήρηση."
      />
      <div className="grid grid-3">
        {TECH.map((tech, i) => (
          <Reveal key={tech.t} className="card" delay={(i % 3) * 80}>
            <h3 className="h3">{tech.t}</h3>
            <div className="num mt-1" style={{ color: "var(--faint)", letterSpacing: 0 }}>
              {tech.s}
            </div>
            <p className="faint mt-2" style={{ fontSize: "0.92rem" }}>
              {tech.d}
            </p>
            <div className="tags mt-3">
              {tech.tags.map((tg) => (
                <span key={tg} className="tag">
                  {tg}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Node({
  t,
  s,
  opt,
  highlight,
}: {
  t: string;
  s: string;
  opt?: boolean;
  highlight?: boolean;
}) {
  return (
    <div
      className={`node ${opt ? "opt" : ""}`}
      style={highlight ? { background: "var(--grad-soft)", borderColor: "var(--line-strong)" } : undefined}
    >
      <div className="node-t">{t}</div>
      <div className="node-s">{s}</div>
    </div>
  );
}

export function Architecture() {
  return (
    <Section id="architecture">
      <SectionHeader
        eyebrow="Αρχιτεκτονική Συστήματος"
        title="Πώς δουλεύει"
        lead="Μια απλή, ταχύτατη ροή: ο επισκέπτης εξυπηρετείται από το παγκόσμιο δίκτυο της Vercel, με τα δεδομένα και τα έγγραφα στο Supabase και την ομάδα σας στην πύλη διαχείρισης."
      />
      <Reveal>
        <div className="flow">
          <Node t="Χρήστης" s="Υπολογιστής · Κινητό · Tablet" />
          <div className="flow-arrow">↓</div>
          <Node
            t="Next.js · Vercel Edge Network"
            s="Server Side Rendering, παγκόσμιο CDN, αυτόματες δημοσιεύσεις"
            highlight
          />
          <div className="flow-arrow">↓</div>
          <div className="grid grid-3">
            <Node t="Supabase · Postgres" s="Δεδομένα παρόχων & αιτήσεων" />
            <Node t="Supabase · Storage" s="Δικαιολογητικά (έγγραφα)" />
            <Node t="Πύλη διαχείρισης" s="Back office για την ομάδα σας" />
          </div>
          <div className="flow-arrow">↓</div>
          <div className="grid grid-2">
            <Node t="Cron · Άντληση δεδομένων" s="Προαιρετικό: μηνιαία ενημέρωση τιμών" opt />
            <Node t="Auth · Λογαριασμοί" s="Προαιρετικό: χρήστες & έξυπνες προτάσεις" opt />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

const STEPS = [
  { t: "Προφίλ", d: "Ο χρήστης δηλώνει κατανάλωση και τύπο παροχής." },
  { t: "Σύγκριση", d: "Βλέπει τα προγράμματα όλων των παρόχων, ταξινομημένα." },
  { t: "Επιλογή", d: "Διαλέγει το πρόγραμμα που ταιριάζει στις ανάγκες του." },
  { t: "Δικαιολογητικά", d: "Ανεβάζει τα απαραίτητα έγγραφα με ασφάλεια." },
  { t: "Αίτηση", d: "Η ομάδα σας παραλαμβάνει τον φάκελο και αναλαμβάνει τη διαδικασία." },
];

export function Journey() {
  return (
    <Section id="journey">
      <SectionHeader
        eyebrow="Διαδρομή Χρήστη"
        title="Από τη σύγκριση στην αλλαγή παρόχου"
        lead="Κάθε βήμα έχει έναν ξεκάθαρο ρόλο: να φέρει τον χρήστη, ομαλά, ένα βήμα πιο κοντά στην ολοκλήρωση της αίτησης."
      />
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(168px, 1fr))" }}>
        {STEPS.map((s, i) => (
          <Reveal key={s.t} className="card" delay={i * 70}>
            <div className="grad" style={{ fontSize: "1.8rem", fontWeight: 800 }}>
              {String(i + 1).padStart(2, "0")}
            </div>
            <h3 className="h3 mt-2" style={{ fontSize: "1.05rem" }}>
              {s.t}
            </h3>
            <p className="faint mt-2" style={{ fontSize: "0.9rem", margin: 0 }}>
              {s.d}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

type TreeNode = string | { label: string; children: string[] };

function Tree({ nodes }: { nodes: TreeNode[] }) {
  return (
    <ul className="tree">
      {nodes.map((n, i) =>
        typeof n === "string" ? (
          <li key={i} className="branch">
            {n}
          </li>
        ) : (
          <li key={i}>
            <span className="branch">{n.label}</span>
            <ul>
              {n.children.map((c, j) => (
                <li key={j}>{c}</li>
              ))}
            </ul>
          </li>
        )
      )}
    </ul>
  );
}

const MAP: { num: string; title: string; nodes: TreeNode[] }[] = [
  {
    num: "A",
    title: "Δημόσιο (Public)",
    nodes: [
      "Αρχική",
      { label: "Σύγκριση προγραμμάτων", children: ["Προφίλ", "Αποτελέσματα", "Καρτέλα προγράμματος"] },
      "Επιλογή & αίτηση",
      "Ανέβασμα δικαιολογητικών",
      "Επικοινωνία / Συχνές ερωτήσεις",
    ],
  },
  {
    num: "B",
    title: "Διαχείριση (Back office)",
    nodes: ["Αιτήσεις & έγγραφα", "Διαχείριση παρόχων & προγραμμάτων", "Καταστάσεις & εξαγωγές"],
  },
  {
    num: "Γ",
    title: "Λογαριασμοί χρηστών (προαιρετικό)",
    nodes: ["Εγγραφή / Σύνδεση", "Προφίλ παροχής", "Προτάσεις & ειδοποιήσεις"],
  },
];

export function Sitemap() {
  return (
    <Section id="sitemap">
      <SectionHeader
        eyebrow="Αρχιτεκτονική"
        title="Χάρτης πλατφόρμας"
        lead="Καθαρή δομή που οδηγεί τον χρήστη από τη σύγκριση στην αίτηση, με ξεχωριστό χώρο διαχείρισης για την ομάδα σας."
      />
      <div className="grid grid-3">
        {MAP.map((m, i) => (
          <Reveal key={m.title} className="card" delay={i * 80}>
            <div className="num">{m.num}</div>
            <h3 className="h3 mt-2" style={{ fontSize: "1.05rem" }}>
              {m.title}
            </h3>
            <div className="mt-3">
              <Tree nodes={m.nodes} />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
