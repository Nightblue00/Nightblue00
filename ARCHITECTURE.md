# Architettura del Sistema: Financial News Aggregator & Market Data Platform

## 1. Architettura Generale del Sistema

Il sistema è progettato come un'applicazione a microservizi (o modulare in fase MVP) containerizzata, ottimizzata per la scalabilità e la gestione dei dati in tempo reale.

### Diagramma Testuale
```text
[Utente Browser]
      |
      v
[Load Balancer / Reverse Proxy (Nginx/Traefik - opzionale in dev)]
      |
      +------------------------+
      |                        |
[Frontend: Next.js]      [Backend: FastAPI] <---> [AI Service: Local LLM/Bert]
(SSR + Client Data)            |
                               |
                   +-----------+-----------+
                   |                       |
           [PostgreSQL DB]           [Data Ingestion Workers]
        (News, User Data)                  |
                                           v
                                    [External APIs]
                                (Finnhub, AlphaVantage, RSS)
```

### Componenti

*   **Backend**: Python con **FastAPI**. Scelto per le prestazioni elevate (Asynchronous), il supporto nativo per la concorrenza (utile per le chiamate API esterne e l'elaborazione AI) e la tipizzazione forte (Pydantic).
*   **Database**: **PostgreSQL**. Relazionale, robusto. Schema ottimizzato per query temporali (news ordinate per data). In futuro scalabile con **TimescaleDB** per i dati tick-by-tick.
*   **Caching**: **Redis** (opzionale nell'MVP, consigliato in prod) per cacheare le risposte API delle news e i prezzi correnti, riducendo le chiamate al DB e alle API esterne (costose).
*   **Pipeline Dati**: Task asincroni (gestiti internamente a FastAPI via `asyncio` o esternamente con Celery) che interrogano periodicamente le fonti legali e normalizzano i dati.
*   **Frontend**: **Next.js (React)**. Server-Side Rendering (SSR) per SEO ottimale sulle notizie. Interfaccia reattiva per i grafici.
*   **AI Service**: Modulo integrato nel backend (o microservizio separato) che carica modelli locali (es. FinBERT) per analizzare il sentiment dei titoli delle notizie prima del salvataggio nel DB.

### Flusso Dati End-to-End
1.  **Ingestion**: Il worker si sveglia (cron job), chiama le API esterne (es. Finnhub) e scarica le ultime news.
2.  **Processing**: Il testo viene passato al modello AI locale. Viene assegnato uno score (-1 a +1) e una categoria.
3.  **Storage**: La notizia arricchita viene salvata in PostgreSQL.
4.  **Serving**: L'utente apre la dashboard. Next.js richiede le news al Backend. Il Backend serve i dati (magari dalla cache).

---

## 2. Fonti di Dati Legali

È fondamentale rispettare il copyright e i Termini di Servizio (ToS). **No scraping di siti editoriali protetti.**

### API Finanziarie (Modello Freemium/Free)
*   **Finnhub.io**: Ottimo per news di mercato in tempo reale, sentiment e prezzi base. (Free tier generoso).
*   **Alpha Vantage**: Dati storici e tecnici, news feed (limitato nel free tier).
*   **Yahoo Finance API**: Attenzione, l'uso commerciale diretto spesso richiede licenze, ma esistono wrapper ufficiosi (yfinance) per uso personale/educativo. Per un prodotto commerciale, usare fornitori ufficiali.
*   **Twelve Data**: Ottima per Forex e Crypto.

### News API Aggregabili
*   Utilizzare solo API che forniscono **titolo, sommario e link originale**. Non riprodurre l'articolo intero.
*   **RSS Feed Ufficiali**: Molti siti (es. Reuters, CNBC) offrono RSS. **Regola d'oro**: Mostrare Titolo + Snippet + Link alla fonte. Mai fare scraping del `<body>` della pagina di destinazione senza permesso.

### Dati Macro & Istituzionali (Open Data)
*   **ECB (Banca Centrale Europea)**: Statistical Data Warehouse (SDW) API.
*   **FRED (Federal Reserve Economic Data)**: API eccellente per dati macro USA/Globali.
*   **Istat / Eurostat**: Portali Open Data.

### Best Practice Legalità
1.  **Attribuzione**: Sempre citare la fonte (es. "Fonte: Reuters").
2.  **Link-back**: Ogni notizia deve linkare all'articolo originale.
3.  **Robots.txt**: Se si accede a feed pubblici, rispettare il `User-agent`.
4.  **No Full-Text**: Mai salvare o mostrare il contenuto intero dell'articolo se non si possiede la licenza.

---

## 3. Funzionalità del Sito (MVP & Roadmap)

### MVP (Minimum Viable Product - Implementato ora)
1.  **Dashboard News**: Lista scrollabile di notizie con Titolo, Fonte, Data, Badge Sentiment (Positivo/Negativo/Neutro).
2.  **Market Ticker**: Prezzi aggiornati (mockati o real-time) per asset principali (AAPL, BTC, EUR/USD).
3.  **Dettaglio News**: Modale o pagina dedicata con snippet e analisi AI, più link esterno.
4.  **Filtri**: Filtra per "Crypto", "Azioni", "Forex".

### Funzionalità Avanzate (Future)
*   **Calendario Economico**: Integrazione dati macro (es. Non-Farm Payrolls).
*   **TradingView Widget**: Integrazione grafici interattivi (libreria legale gratuita di TradingView).
*   **Watchlist Utente**: Login utente e salvataggio asset preferiti.
*   **Notifiche**: Telegram Bot push per news ad alto impatto.

---

## 4. Componenti AI (Locale)

Per l'MVP utilizziamo un modello locale per evitare costi API.

*   **Modello**: `ProsusAI/finbert` (Hugging Face). È un modello BERT specializzato sul linguaggio finanziario.
*   **Task**: Sentiment Analysis (Positive, Negative, Neutral).
*   **Integrazione**:
    *   Caricamento modello all'avvio del Backend (in memoria).
    *   Pipeline: `Testo News` -> `Tokenizer` -> `Model` -> `Softmax` -> `Label`.

---

## 5. Specifiche Tecniche

### Struttura Cartelle
```
/
├── backend/
│   ├── app/
│   │   ├── api/            # Endpoints
│   │   ├── core/           # Config, Security
│   │   ├── db/             # Models, Session
│   │   ├── services/       # AI, DataFetching
│   │   └── main.py
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── app/            # Next.js App Router
│   │   └── lib/
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
└── ARCHITECTURE.md
```

### Schema Database (Semplificato)

**Table: `news`**
*   `id` (PK)
*   `external_id` (Unique - per evitare duplicati)
*   `title` (String)
*   `summary` (Text)
*   `published_at` (Datetime)
*   `source` (String)
*   `url` (String)
*   `sentiment_score` (Float)
*   `sentiment_label` (String: POS/NEG/NEU)
*   `category` (String)

**Table: `assets`**
*   `symbol` (PK, es. AAPL)
*   `name`
*   `type` (Stock, Crypto)

### Sicurezza
*   **CORS**: Configurato in FastAPI per accettare richieste solo dal dominio del frontend.
*   **Env Vars**: Chiavi API e DB credentials mai nel codice, solo in `.env`.

---

## 6. UX/UI per Trader

*   **Dark Mode**: Default. I trader passano ore davanti allo schermo. Colori a basso contrasto (grigio scuro/blu notte) con accenti semantici (Verde/Rosso acceso per i prezzi).
*   **Densità Dati**: Interfaccia compatta. Molte informazioni in poco spazio, ma leggibili. Font monospaziati per i numeri.
*   **Rapidità**: Le notizie devono apparire istantaneamente.

---

## 7. Piano di Sviluppo (Stime)

1.  **Setup & Architettura**: 2 ore (Fatto).
2.  **Backend Core & DB**: 4 ore.
3.  **Data Pipeline & AI**: 6 ore (incluso setup modello locale).
4.  **Frontend Setup & UI**: 6 ore.
5.  **Integrazione & Testing**: 4 ore.
6.  **Refinement**: 2 ore.

**Totale stimato per MVP**: ~24 ore di lavoro effettivo.
