# Financial News Aggregator MVP

Questo repository contiene il codice sorgente per una piattaforma di aggregazione notizie finanziarie e dati di mercato, progettata con un'architettura a microservizi.

## 🚀 Quick Start

### Prerequisiti
*   Docker & Docker Compose
*   (Opzionale) Python 3.10+ e Node.js 18+ per sviluppo locale senza Docker.

### Avvio con Docker (Consigliato)

1.  Clona il repository.
2.  Crea un file `.env` nella root (puoi copiare `.env.example` se presente, o lasciare i default per ora).
3.  Esegui:
    ```bash
    docker-compose up --build
    ```
4.  Accedi ai servizi:
    *   **Frontend**: http://localhost:3000
    *   **Backend API Docs**: http://localhost:8000/docs

## 🏗 Struttura Progetto

*   `backend/`: API Server scritto in Python (FastAPI). Gestisce database, AI sentiment analysis e data ingestion.
*   `frontend/`: Interfaccia utente scritta in TypeScript (Next.js).
*   `db/`: (Gestito da Docker) PostgreSQL database.

## 🛠 Stack Tecnologico

*   **Backend**: FastAPI, SQLAlchemy, Pydantic, FinBERT (Sentiment Analysis).
*   **Frontend**: Next.js 14 (App Router), Tailwind CSS, Lucide Icons.
*   **Database**: PostgreSQL.
*   **DevOps**: Docker, Docker Compose.

## ⚖️ Note Legali
Questo progetto utilizza dati di esempio (Mock) di default.
Per l'uso in produzione con dati reali:
1.  Ottenere chiavi API valide da fornitori come Finnhub o AlphaVantage.
2.  Configurare le chiavi nel file `.env`.
3.  Rispettare i termini di servizio dei fornitori dati.
4.  **NON** effettuare scraping illegale di siti web di notizie.

## 📝 Roadmap Sviluppo

Vedere [ARCHITECTURE.md](./ARCHITECTURE.md) per i dettagli completi.
