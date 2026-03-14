# Mijma - African Social Network

Welcome to the Mijma Monorepo! This repository contains the MVP for the Mijma social network.

## Directory Structure

*   `api/`: Node.js + Express backend, using Sequelize and PostgreSQL.
*   `web/`: React.js + Vite frontend for the web application MVP.
*   `mobile/`: React Native (Expo) application for the mobile MVP.

## Getting Started

### 1. Database Setup
Ensure you have PostgreSQL running locally with the following credentials (or update `api/.env`):
*   Database Name: `mijma_db`
*   User: `postgres`
*   Password: `postgres`
*   Host: `localhost`
*   Port: `5432`

### 2. Running the API
```bash
cd api
npm install
npm run dev
```

### 3. Running Web App
```bash
cd web
npm install
npm run dev
```

### 4. Running Mobile App
```bash
cd mobile
npm install
npx expo start
```
