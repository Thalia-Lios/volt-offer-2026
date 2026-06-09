"use client";

import { Reveal, Section, SectionHeader, Icon } from "@/components/ui";

function Tags({ items }: { items: string[] }) {
  return (
    <Reveal delay={160}>
      <div className="tags" style={{ marginTop: -20, marginBottom: 8 }}>
        {items.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
    </Reveal>
  );
}

function FeatureGrid({ items }: { items: { t: string; d: string }[] }) {
  return (
    <div className="grid grid-4">
      {items.map((f, i) => (
        <Reveal key={f.t} className="card" delay={(i % 4) * 70}>
          <div className="num">{String(i + 1).padStart(2, "0")}</div>
          <h3 className="h3 mt-2" style={{ fontSize: "1.05rem" }}>
            {f.t}
          </h3>
          <p className="faint mt-2" style={{ fontSize: "0.92rem", margin: 0 }}>
            {f.d}
          </p>
        </Reveal>
      ))}
    </div>
  );
}

const COMPARISON = [
  { t: "Προφίλ κατανάλωσης", d: "Ο χρήστης δηλώνει τύπο παροχής, μηνιαία κατανάλωση (kWh), νυχτερινό τιμολόγιο και κατηγορία (οικιακό ή επαγγελματικό)." },
  { t: "Σύγκριση όλων των παρόχων", d: "Λίστα προγραμμάτων από όλες τις εταιρείες, με φίλτρα και ταξινόμηση κατά τιμή." },
  { t: "Εξατομικευμένη εκτίμηση", d: "Υπολογισμός μηνιαίου κόστους με βάση πάγια, χρέωση ανά kWh και εκπτώσεις." },
  { t: "Καρτέλα προγράμματος", d: "Αναλυτικά χαρακτηριστικά κάθε πλάνου, με σαφές κάλεσμα για δράση (Call to Action)." },
  { t: "Παράλληλη σύγκριση", d: "Προβολή επιλεγμένων προγραμμάτων δίπλα στο ίδιο πλαίσιο για άμεση αξιολόγηση." },
  { t: "Κατηγοριοποίηση χρεώσεων", d: "Χρωματική κωδικοποίηση των τύπων τιμολογίου (σταθερό ή κυμαινόμενο)." },
  { t: "Διαχείριση παρόχων", d: "Πίνακας διαχείρισης (Admin) για καταχώρηση και ενημέρωση των τιμών χειροκίνητα." },
  { t: "SEO & ταχύτητα", d: "Server Side Rendering, βελτιστοποίηση και δομημένα δεδομένα (Schema) για κορυφαία κατάταξη." },
];

export function Comparison() {
  return (
    <Section id="comparison">
      <SectionHeader eyebrow="Παραδοτέο 01" title="Η μηχανή σύγκρισης" />
      <Tags items={["Next.js", "Responsive", "Εξατομικευμένη εκτίμηση"]} />
      <FeatureGrid items={COMPARISON} />
    </Section>
  );
}

const DOCS = [
  { t: "Ασφαλές ανέβασμα εγγράφων", d: "Ο χρήστης ανεβάζει ταυτότητα, πρόσφατο λογαριασμό και φωτογραφία μετρητή απευθείας στην πλατφόρμα." },
  { t: "Έλεγχος αρχείων", d: "Υποστήριξη PDF και εικόνας, έλεγχος μεγέθους και τύπου, με προεπισκόπηση πριν την υποβολή." },
  { t: "Φόρμα αίτησης", d: "Συλλογή στοιχείων επικοινωνίας και του επιλεγμένου προγράμματος, με προστασία από spam." },
  { t: "Πύλη διαχείρισης", d: "Η ομάδα σας βλέπει κάθε αίτηση, τα έγγραφα και την κατάστασή της σε έναν καθαρό πίνακα." },
  { t: "Καταστάσεις αίτησης", d: "Παρακολούθηση ροής: Νέα, Σε επεξεργασία, Ολοκληρωμένη." },
  { t: "Αυτόματες ειδοποιήσεις", d: "Email στον χρήστη και στην ομάδα σας σε κάθε νέα υποβολή αίτησης." },
  { t: "Ασφάλεια & GDPR", d: "Κρυπτογραφημένη αποθήκευση, συγκατάθεση και πλήρης προστασία προσωπικών δεδομένων." },
  { t: "Εξαγωγή δεδομένων", d: "Λήψη αιτήσεων και εγγράφων για περαιτέρω διαχείριση εκτός πλατφόρμας." },
];

export function Documents() {
  return (
    <Section id="documents">
      <SectionHeader eyebrow="Παραδοτέο 02" title="Δικαιολογητικά & πύλη διαχείρισης" />
      <Tags items={["Ασφαλές ανέβασμα", "Back office", "GDPR"]} />
      <FeatureGrid items={DOCS} />
    </Section>
  );
}

const ADDONS = [
  {
    icon: "zap",
    t: "Αυτόματη άντληση δεδομένων",
    en: "Live Data Fetching",
    d: "Στην αρχή κάθε μήνα, το σύστημα αντλεί αυτόματα τις τρέχουσες τιμές από τους παρόχους, ώστε η σύγκριση να είναι πάντα ενημερωμένη χωρίς χειροκίνητη καταχώρηση.",
    items: [
      "Προγραμματισμένη εκτέλεση (Cron) στην αρχή κάθε μήνα",
      "Αυτόματη ενημέρωση τιμών και προγραμμάτων",
      "Έλεγχοι εγκυρότητας και ειδοποίηση για αλλαγές",
      "Ιστορικό τιμών για στατιστικά και τάσεις",
    ],
  },
  {
    icon: "user",
    t: "Λογαριασμοί χρηστών & έξυπνες προτάσεις",
    en: "User Accounts & Smart Recommendations",
    d: "Οι χρήστες δημιουργούν λογαριασμό, αποθηκεύουν τα στοιχεία της παροχής τους και λαμβάνουν εξατομικευμένες προτάσεις.",
    items: [
      "Εγγραφή και σύνδεση (Authentication) με ασφαλή διαχείριση",
      "Προφίλ παροχής και ιστορικό κατανάλωσης",
      "Έξυπνη πρόταση καλύτερου προγράμματος για ανανέωση",
      "Ειδοποιήσεις λήξης και ανανέωσης συμβολαίου",
      "Προτάσεις συνδυαστικών προϊόντων (π.χ. ασφάλεια κατοικίας)",
    ],
  },
];

export function AddOns() {
  return (
    <Section id="addons">
      <SectionHeader
        eyebrow="Προαιρετικές Προσθήκες"
        title={
          <>
            Επεκτάσεις με <span className="grad">επιπλέον κόστος</span>
          </>
        }
        lead="Δύο προαιρετικές προσθήκες που επεκτείνουν την πλατφόρμα και κοστολογούνται ξεχωριστά."
      />
      <div className="grid grid-2">
        {ADDONS.map((a, i) => (
          <Reveal key={a.t} className="card" delay={i * 90}>
            <div className="row between" style={{ alignItems: "flex-start" }}>
              <div className="icon-badge">
                <Icon name={a.icon} />
              </div>
              <span className="badge-extra">+ κόστος</span>
            </div>
            <h3 className="h3 mt-3" style={{ fontSize: "1.25rem" }}>
              {a.t}
            </h3>
            <div className="muted" style={{ fontSize: "0.82rem", marginTop: 4 }}>
              {a.en}
            </div>
            <p className="faint mt-2" style={{ fontSize: "0.96rem" }}>
              {a.d}
            </p>
            <ul className="blist mt-2">
              {a.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
