# NewWaveDB (MongoDB + Express + Mongoose)

Backend API dla “NewWave Festival” z trzema zasobami: `testimonials`, `concerts`, `seats`.  
Projekt pokazuje połączenie z MongoDB, modele Mongoose, CRUD, walidacje i proste testy HTTP.

## Stack
- Node.js + Express
- MongoDB (lokalnie)
- Mongoose
- dotenv, cors
- nodemon (dev)

---

## Wymagania
- Node.js ≥ 18
- MongoDB Community uruchomione lokalnie (`mongodb://127.0.0.1:27017`)

---

## Szybki start

```bash
# 1) installe
npm install

# 2) konfiguracja środowiska
cp .env.example .env   # jeśli masz .env.example
# ...albo utwórz .env ręcznie (patrz niżej)

# 3) dev serwer
npm run dev
# Server running on http://localhost:8000
# ✅ Connected to database
