# Setup & Run Instructions

## Prerequisites

- Node.js v18+
- npm v9+
- Angular CLI v17+

---

## Installation

1. Clone the repository

2. Install dependencies:

   npm install

3. Start development server:

   npm start

4. Open browser:

   http://localhost:4200

---

## Production Build

Run:

   npm run build

Build output will be generated in:

   /dist/

---

## Available Scripts

npm start       → Run development server  
npm run build   → Create production build  
npm test        → Execute unit tests  

---

## Data Source

The application currently uses local mock data.

To integrate with a backend API, update:

services/product.service.ts