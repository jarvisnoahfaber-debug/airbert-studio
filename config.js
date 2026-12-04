// Airbert Studio – Konfiguration. Enthält KEINE Geheimnisse (die Client-ID ist öffentlich).
window.AIRBERT_STUDIO_CONFIG = {
  // 'demo' = lokale Simulation · 'drive' = echtes Postfach im Google-Drive-Eingang
  // 'drive' = echtes Postfach. Demo jederzeit über ?demo=1 erreichbar.
  mode: 'drive',
  // Google-OAuth-Client-ID (Typ „Webanwendung“), autorisierter Ursprung = Adresse dieser App
  googleClientId: '580094798911-2nj91ssenunie3jkuq9tdlk30e9k2piv.apps.googleusercontent.com',
  // „Büro Ranzmaier/00_EINGANG_ZU_SORTIEREN“
  inboxFolderId: '1sHI7_Sy92e-00JEYa79_3GmEhw6ct-LT',
  // Von Airbert am 02.12.2026 angelegter Ordner „_studio“ – die App legt ihn nie selbst an
  studioFolderId: '1Iw5dBEny7YT5A0CJevUq0jpqrnv5lkFs',
  // Nur diese Konten dürfen Aufträge anlegen und freigeben. Christofer gibt weiterhin im Chat frei.
  approverEmails: ['noahjonastomfaber@gmail.com'],
  // Google-Konto, mit dem Airbert (gog) in den Eingang schreibt – laut Airbert, Stand 02.12.2026
  airbertEmail: 'christofer.ranzmaier@fpoe.tirol',
  ackWarnMinutes: 30,
  resultUnclearMinutes: 20,
};
