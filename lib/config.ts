// =============================================================================
//  ΡΥΘΜΙΣΕΙΣ ΠΡΟΤΑΣΗΣ  (επεξεργαστείτε εδώ)
//  Όλα τα μεταβλητά στοιχεία της πρότασης βρίσκονται σε αυτό το αρχείο.
//  Όπου βλέπετε [____] ή [€___] συμπληρώστε τη δική σας τιμή.
// =============================================================================

export const CONFIG = {
  // Εσωτερική ονομασία πρότασης (placeholder, όπως το "Project Clarity").
  // Το προϊόν παραμένει χωρίς όνομα προς το παρόν.
  codename: "Project Volt",

  // Πώς αναφερόμαστε στο προϊόν μέσα στο κείμενο (παραμένει unnamed).
  product: "η πλατφόρμα",

  // Επωνυμία πελάτη (συμπληρώστε).
  client: "[Επωνυμία Πελάτη]",

  // Υπογραφή στούντιο.
  studio: "designco",

  // Κωδικός πρόσβασης για το εμπιστευτικό έγγραφο.
  // Soft client-side gate (όπως στην πρόταση ichoose), όχι πραγματική ασφάλεια.
  gatePassword: "VOLT2026",

  // Ημερομηνίες.
  preparedDate: "Ιούνιος 2026",
  deliveryDate: "Σεπτέμβριος 2026",
  kickoffDate: "Αρχές Ιουλίου 2026",

  // Επικοινωνία.
  contactEmail: "papadosifakis@designco.agency",

  // Έτος για το footer / copyright.
  year: "2026",
};

// Ενότητες, με τη σειρά εμφάνισης. Το id χρησιμοποιείται για anchors & scroll-spy.
export const SECTIONS: { id: string; label: string }[] = [
  { id: "intro", label: "Εισαγωγή" },
  { id: "contents", label: "Περιεχόμενα" },
  { id: "opportunity", label: "Αφετηρία" },
  { id: "solution", label: "Η Λύση" },
  { id: "comparison", label: "Σύγκριση" },
  { id: "documents", label: "Δικαιολογητικά" },
  { id: "addons", label: "Προσθήκες" },
  { id: "technology", label: "Τεχνολογία" },
  { id: "architecture", label: "Αρχιτεκτονική" },
  { id: "journey", label: "Διαδρομή" },
  { id: "sitemap", label: "Δομή" },
  { id: "timeline", label: "Χρονοδιάγραμμα" },
  { id: "investment", label: "Επένδυση" },
  { id: "delivery", label: "Παράδοση" },
  { id: "next", label: "Επόμενα Βήματα" },
];
