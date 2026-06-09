"use client";

import { CONFIG } from "@/lib/config";
import { Reveal, Section, SectionHeader, Icon } from "@/components/ui";

/* ============================== ΧΡΟΝΟΔΙΑΓΡΑΜΜΑ ============================== */

const PHASES = [
  {
    n: "01",
    t: "Ανακάλυψη & Σχεδιασμός (Discovery)",
    dur: "2 εβδ.",
    w: "Εβδ. 1 έως 2",
    tasks: ["Workshop & στόχοι", "Αρχιτεκτονική πληροφοριών", "Μοντέλο δεδομένων παρόχων & προγραμμάτων", "Moodboard & κατεύθυνση σχεδίασης"],
  },
  {
    n: "02",
    t: "UX / UI & Design System",
    dur: "2 εβδ.",
    w: "Εβδ. 2 έως 4",
    tasks: ["Wireframes", "UI σχεδίαση ροής σύγκρισης", "Responsive σε όλες τις συσκευές", "Έγκριση σχεδίασης"],
  },
  {
    n: "03",
    t: "Μηχανή σύγκρισης (Ανάπτυξη)",
    dur: "2 εβδ.",
    w: "Εβδ. 4 έως 6",
    tasks: ["Μοντέλο δεδομένων & καταχώρηση", "Φίλτρα & υπολογισμός κόστους", "Πίνακας διαχείρισης παρόχων"],
  },
  {
    n: "04",
    t: "Δικαιολογητικά & Back office",
    dur: "2 εβδ.",
    w: "Εβδ. 6 έως 8",
    tasks: ["Ασφαλές ανέβασμα & αποθήκευση", "Πύλη διαχείρισης αιτήσεων", "Αυτόματες ειδοποιήσεις"],
  },
  {
    n: "05",
    t: "Περιεχόμενο, SEO & Ασφάλεια",
    dur: "1 εβδ.",
    w: "Εβδ. 8 έως 9",
    tasks: ["Ελληνικά κείμενα", "Metadata SEO", "GDPR & συγκατάθεση"],
  },
  {
    n: "06",
    t: "QA & Έναρξη λειτουργίας (Go-Live)",
    dur: "1 εβδ.",
    w: "Εβδ. 9 έως 10",
    tasks: ["Έλεγχοι σε συσκευές & browsers", "Ρύθμιση domain & ανακατευθύνσεις", "Εκπαίδευση & παράδοση"],
  },
];

export function Timeline() {
  return (
    <Section id="timeline">
      <SectionHeader
        eyebrow="Χρονοδιάγραμμα"
        title="Από τη σύλληψη στην έναρξη λειτουργίας"
        lead="Ένα ρεαλιστικό πλάνο περίπου 10 εβδομάδων για τον βασικό κορμό. Οι προαιρετικές προσθήκες επεκτείνουν το πλάνο."
      />
      <Reveal>
        <div className="row" style={{ gap: 10, marginBottom: 24 }}>
          <span className="tag">Έναρξη: {CONFIG.kickoffDate}</span>
          <span className="tag">Στόχος: {CONFIG.deliveryDate}</span>
        </div>
      </Reveal>

      <div className="timeline">
        {PHASES.map((p, i) => (
          <Reveal key={p.n} className="phase" delay={i * 50}>
            <div className="card">
              <div className="phase-head">
                <span className="num">{p.n}</span>
                <strong style={{ fontSize: "1.05rem" }}>{p.t}</strong>
                <span className="tag dur">{p.dur}</span>
              </div>
              <div className="muted" style={{ fontSize: "0.8rem", marginBottom: 8 }}>
                {p.w}
              </div>
              <div className="tags">
                {p.tasks.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="muted mt-3" style={{ fontSize: "0.88rem" }}>
          Προαιρετικά: Αυτόματη άντληση δεδομένων (περίπου 1 έως 2 εβδομάδες). Λογαριασμοί & έξυπνες
          προτάσεις (περίπου 2 έως 3 εβδομάδες).
        </p>
      </Reveal>
    </Section>
  );
}

/* ================================ ΕΠΕΝΔΥΣΗ ================================= */

const ITEMS = [
  {
    n: "01",
    t: "Σχεδιασμός UX / UI & Design System",
    sub: ["Αρχιτεκτονική πληροφοριών & δομή", "Wireframes & ροές χρηστών", "UI Design System (Figma)", "Σχεδίαση & Responsive για όλες τις συσκευές"],
    price: "[€___]",
  },
  {
    n: "02",
    t: "Μηχανή σύγκρισης & διαχείριση παρόχων",
    sub: ["Μοντέλο δεδομένων προγραμμάτων", "Φίλτρα, ταξινόμηση & υπολογισμός κόστους", "Πίνακας διαχείρισης (Admin) τιμών"],
    price: "[€___]",
  },
  {
    n: "03",
    t: "Δικαιολογητικά & πύλη διαχείρισης",
    sub: ["Ασφαλές ανέβασμα & αποθήκευση εγγράφων", "Φόρμα αίτησης & καταστάσεις", "Πύλη διαχείρισης & ειδοποιήσεις"],
    price: "[€___]",
  },
  {
    n: "04",
    t: "Ανάπτυξη (Next.js) & ενσωματώσεις",
    sub: ["Υλοποίηση σε Next.js / React", "Σύνδεση Supabase, email & Analytics", "Ταχύτητα, ασφάλεια & δημοσίευση"],
    price: "[€___]",
  },
  {
    n: "05",
    t: "Περιεχόμενο, QA, SEO & Go-Live",
    sub: ["Ελληνικά κείμενα & metadata SEO", "Έλεγχοι, GDPR & ανακατευθύνσεις", "Έναρξη λειτουργίας & συνεδρία παράδοσης"],
    price: "[€___]",
  },
];

const PAY = [
  { pct: "40%", t: "Προκαταβολή", amt: "[€___]", note: "Με την υπογραφή & έναρξη (Kickoff)" },
  { pct: "30%", t: "Ενδιάμεση", amt: "[€___]", note: "Έγκριση σχεδίασης & μηχανής σύγκρισης" },
  { pct: "30%", t: "Παράδοση", amt: "[€___]", note: "Go-Live & τελική αποδοχή" },
];

export function Investment() {
  return (
    <Section id="investment">
      <SectionHeader
        eyebrow="Επένδυση"
        title="Διαφανής κοστολόγηση"
        lead="Συνολική επένδυση για τον βασικό κορμό της πλατφόρμας, αναλυτικά ανά παραδοτέο. Οι προαιρετικές προσθήκες κοστολογούνται ξεχωριστά."
      />

      <Reveal>
        <div className="total">
          <div>
            <div className="eyebrow">Συνολική Επένδυση</div>
            <div className="mt-1" style={{ fontWeight: 600 }}>Βασικός κορμός πλατφόρμας</div>
          </div>
          <div className="amount grad">[€___]</div>
        </div>
      </Reveal>

      <div className="grid mt-3" style={{ gap: 14 }}>
        {ITEMS.map((it, i) => (
          <Reveal key={it.n} className="card" delay={i * 50}>
            <div className="price-row">
              <div className="body">
                <div className="row" style={{ gap: 10 }}>
                  <span className="num">{it.n}</span>
                  <strong style={{ fontSize: "1.05rem" }}>{it.t}</strong>
                </div>
                <ul className="blist mt-2">
                  {it.sub.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div className="price grad">{it.price}</div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Όροι πληρωμής */}
      <Reveal>
        <div className="eyebrow mt-6">Όροι πληρωμής</div>
      </Reveal>
      <div className="grid grid-3 mt-3">
        {PAY.map((p, i) => (
          <Reveal key={p.t} className="card pay" delay={i * 70}>
            <div className="pct grad">{p.pct}</div>
            <div className="mt-1" style={{ fontWeight: 600 }}>{p.t}</div>
            <div className="price mt-1" style={{ fontSize: "1.2rem" }}>{p.amt}</div>
            <div className="muted mt-2" style={{ fontSize: "0.84rem" }}>{p.note}</div>
          </Reveal>
        ))}
      </div>

      {/* Προαιρετικές προσθήκες */}
      <Reveal>
        <div className="eyebrow mt-6">Προαιρετικές προσθήκες</div>
      </Reveal>
      <div className="grid grid-2 mt-3">
        <Reveal className="card">
          <div className="row between">
            <strong>Αυτόματη άντληση δεδομένων</strong>
            <span className="badge-extra">+ κόστος</span>
          </div>
          <div className="muted" style={{ fontSize: "0.82rem", marginTop: 4 }}>Live Data Fetching</div>
          <div className="price grad mt-3">[€___]</div>
          <div className="muted mt-1" style={{ fontSize: "0.84rem" }}>
            εφάπαξ, και [€___] / μήνα (λειτουργία)
          </div>
        </Reveal>
        <Reveal className="card" delay={80}>
          <div className="row between">
            <strong>Λογαριασμοί & έξυπνες προτάσεις</strong>
            <span className="badge-extra">+ κόστος</span>
          </div>
          <div className="muted" style={{ fontSize: "0.82rem", marginTop: 4 }}>User Accounts & Smart Recommendations</div>
          <div className="price grad mt-3">[€___]</div>
          <div className="muted mt-1" style={{ fontSize: "0.84rem" }}>εφάπαξ</div>
        </Reveal>
      </div>

      {/* Πλάνο φροντίδας */}
      <Reveal className="card mt-3">
        <div className="row between">
          <strong style={{ fontSize: "1.1rem" }}>Πλάνο φροντίδας & υποστήριξης</strong>
          <span className="price grad">[€___] / έτος</span>
        </div>
        <div className="muted mt-1" style={{ fontSize: "0.86rem" }}>προαιρετικό</div>
        <div className="grid grid-2 mt-3">
          <ul className="blist">
            <li>Ενημερώσεις περιεχομένου & μικροαλλαγές</li>
            <li>Διαχείριση φιλοξενίας, monitoring & uptime</li>
          </ul>
          <ul className="blist">
            <li>Ενημερώσεις ασφαλείας & εξαρτήσεων</li>
            <li>Υποστήριξη προτεραιότητας (απόκριση εντός 48 ωρών)</li>
          </ul>
        </div>
      </Reveal>

      <Reveal>
        <ul className="note-list mt-4">
          <li>Οι τιμές δεν περιλαμβάνουν ΦΠΑ 24%.</li>
          <li>
            Δεν περιλαμβάνεται κόστος τρίτων παρόχων (domain, premium γραμματοσειρές, stock εικόνες,
            υπηρεσίες δεδομένων). Κοστολογούνται ξεχωριστά εφόσον χρειαστούν.
          </li>
          <li>Επιπλέον εργασία εκτός αντικειμένου: [€__] / ώρα.</li>
        </ul>
      </Reveal>
    </Section>
  );
}

/* ================================ ΠΑΡΑΔΟΣΗ ================================ */

const HANDOVER = [
  { t: "Πηγαίος κώδικας (Source Code)", d: "Πλήρης παράδοση σε ιδιωτικό αποθετήριο (Private Repository) στο GitHub." },
  { t: "Δημοσίευση (Deployment)", d: "Περιβάλλοντα Production & Preview στο Vercel, έτοιμα και ρυθμισμένα." },
  { t: "Βάση & αποθήκευση", d: "Supabase project με τα δεδομένα και τα έγγραφα." },
  { t: "Πρόσβαση διαχείρισης", d: "Λογαριασμοί Back office για την ομάδα σας." },
  { t: "Αρχεία σχεδίασης (Figma)", d: "UI Design System και όλες οι οθόνες." },
  { t: "SEO & Analytics", d: "Ρύθμιση Google Analytics 4, Search Console και Sitemaps." },
];

export function Delivery() {
  return (
    <Section id="delivery">
      <SectionHeader
        eyebrow="Παράδοση"
        title="Τι παραλαμβάνετε"
        lead="Με την έναρξη λειτουργίας αποκτάτε πλήρη ιδιοκτησία της πλατφόρμας, του κώδικα και των δεδομένων."
      />
      <div className="grid grid-3">
        {HANDOVER.map((h, i) => (
          <Reveal key={h.t} className="card" delay={(i % 3) * 80}>
            <h3 className="h3" style={{ fontSize: "1.05rem" }}>{h.t}</h3>
            <p className="faint mt-2" style={{ fontSize: "0.92rem", margin: 0 }}>{h.d}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="card mt-3">
        <h3 className="h3" style={{ fontSize: "1.05rem" }}>Ιδιοκτησία & δικαιώματα</h3>
        <p className="faint mt-2" style={{ margin: 0 }}>
          Κατέχετε πλήρως τον κώδικα, το περιεχόμενο και τα δεδομένα. Η {CONFIG.studio} διατηρεί τα
          δικαιώματα αναφοράς (creative credit).
        </p>
      </Reveal>
    </Section>
  );
}

/* ============================== ΕΠΟΜΕΝΑ ΒΗΜΑΤΑ ============================== */

const NEXT = [
  { n: "01", t: "Έγκριση πρότασης", d: "Επιβεβαίωση του αντικειμένου (Scope), του προϋπολογισμού και του χρονοδιαγράμματος." },
  { n: "02", t: "Σύμβαση & προκαταβολή", d: "Υπογραφή συνεργασίας και καταβολή της προκαταβολής (40%)." },
  { n: "03", t: "Kickoff & Discovery", d: "Workshop και οριστικοποίηση των απαιτήσεων & του μοντέλου δεδομένων." },
  { n: "04", t: "Έναρξη υλοποίησης", d: "Ξεκινά η σχεδίαση και η ανάπτυξη, με στόχο την έναρξη λειτουργίας." },
];

export function NextSteps() {
  return (
    <Section id="next">
      <SectionHeader eyebrow="Επόμενα Βήματα" title="Ας ξεκινήσουμε" />
      <div className="grid grid-4">
        {NEXT.map((s, i) => (
          <Reveal key={s.n} className="card" delay={i * 70}>
            <div className="num">{s.n}</div>
            <h3 className="h3 mt-2" style={{ fontSize: "1.05rem" }}>{s.t}</h3>
            <p className="faint mt-2" style={{ fontSize: "0.9rem", margin: 0 }}>{s.d}</p>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="center mt-6">
          <h2 className="h1">
            Είμαστε έτοιμοι
            <br />
            <span className="grad">να χτίσουμε μαζί.</span>
          </h2>
          <p className="lead mx-auto mt-3" style={{ textAlign: "center" }}>
            Ευχαριστούμε για τον χρόνο σας. Αναμένουμε τα σχόλια και τις ερωτήσεις σας.
          </p>
          <div className="mt-4">
            <a className="btn-grad" href={`mailto:${CONFIG.contactEmail}`}>
              <Icon name="mail" size={18} /> {CONFIG.contactEmail}
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="container">
        {CONFIG.codename} · Εμπιστευτικό έγγραφο · {CONFIG.preparedDate}
        <div className="mt-1" style={{ fontWeight: 700, color: "var(--faint)" }}>{CONFIG.studio}</div>
      </div>
    </footer>
  );
}
