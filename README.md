# Holbæk Red Devils — Trænerhub

Lukket, mobilvenlig web-app til **Holbæk Red Devils** med træningskalender (2026–2029), årsopdelt fremmødestatistik, dokumentarkiv og brugerstyring med admin-godkendelse.

## Projektstruktur

```text
hrd-traenerhub/
├── .github/workflows/deploy.yml   # Automatisk deploy til GitHub Pages ved push til main
├── .nojekyll                      # Sikrer direkte levering af statiske filer på GitHub Pages
├── index.html                     # Hovedside med login-skærm og lukket trænerportal
├── manifest.webmanifest           # PWA-opsætning ("Føj til hjemmeskærm" på mobil)
├── assets/
│   ├── icon.svg                   # Klub-ikon til browser og mobil
│   ├── css/styles.css             # Responsivt design (mørkt tema + klubrød)
│   └── js/
│       ├── config.js              # Indsæt din Supabase URL og Anon Key her
│       ├── seed-data.js           # Komplet træningskalender 2026–2029 (322 pas) & dokumenter
│       └── app.js                 # Logik til login, godkendelse, kalender, statistik & eksport
└── supabase/
    └── schema.sql                 # SQL-opsætning til Supabase (tabeller + sikkerhedsregler/RLS)
```

## Opsætning på 3 trin

### 1. Upload til GitHub & slå GitHub Pages til
1. Opret et nyt repository på GitHub (f.eks. `hrd-traenerhub`).
2. Upload alle filer og mapper fra denne ZIP-fil til `main`-branchen.
3. Gå til **Settings → Pages** i dit GitHub-repository og vælg **Source: GitHub Actions**.
4. Siden bygges automatisk og får dit eget GitHub Pages-link.

### 2. Opret database & login på Supabase (gratis)
1. Opret et gratis projekt på [supabase.com](https://supabase.com).
2. Åbn **SQL Editor → New Query**, indsæt hele indholdet fra `supabase/schema.sql`, og tryk **Run**.
3. Gå til **Project Settings → API** og kopiér din **Project URL** og **anon public key**.
4. Åbn `assets/js/config.js` i dit GitHub-repository, indsæt de to værdier, og gem filen.

### 3. Opret din Admin-konto og godkend trænere
1. Åbn dit GitHub Pages-link og klik på **Opret bruger**.
2. **Den første bruger, der opretter sig, bliver automatisk sat som `admin`** (Head Coach) og får adgang med det samme.
3. Alle efterfølgende trænere, der opretter sig, får status som **Afventer godkendelse**, indtil du godkender dem under fanen **Brugere & Adgang**.
