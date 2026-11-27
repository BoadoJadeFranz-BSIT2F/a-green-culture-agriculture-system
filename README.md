# A Green Culture

An academic agricultural marketplace and farm management system for ITEC 116 – Systems Integration. The prototype connects a React/TypeScript frontend to a NestJS REST API and MySQL through TypeORM.

## Features

- Consumer storefront, basket, purchase history, optional simulated payments and saved fictional payment providers.
- Farmer farm and product CRUD, stock management and harvest records.
- Administrator account management, agricultural records, order review, payments and deliveries.
- JWT authentication, bcrypt password hashing, role and ownership checks, input validation and relational constraints.
- 39 HTTP routes (including two diagnostics), 10 database tables and 85 prepared Postman requests.

## Repository layout

```text
a-green-culture-backend/
  src/                         NestJS modules, controllers, services, entities
  database/schema.sql          Complete MySQL schema
  scripts/seed-admin.cjs        Local administrator setup
  postman/                     Postman collection
  API_REFERENCE.md              Endpoint inventory and examples
  .env.example                 Environment template
  a-green-culture-frontend/     React application
```

## Local setup (Windows / PowerShell)

Requirements: Node.js 18+ (Node.js 22 recommended), npm, MySQL 8.0, Git and Postman.

```powershell
git clone https://github.com/BoadoJadeFranz-BSIT2F/a-green-culture-agriculture-system.git
cd a-green-culture-agriculture-system/a-green-culture-backend
npm install
Copy-Item .env.example .env
notepad .env
```

Set your local MySQL username/password, a unique JWT secret of at least 32 characters, and a local administrator password (8–72 printable ASCII characters with a letter and number). Keep the database name `a_green_culture_db` for the supplied schema. Never commit `.env`.

Open the MySQL command-line client and execute the complete `database/schema.sql` using the `SOURCE` command with the actual absolute path (use forward slashes). This schema creates the database and ten tables without dropping existing data. Use a clean local database for review; do not run tests on important records. The schema contains no private account records.

Back in the backend terminal:

```powershell
npm run seed:admin
npm run build
npm run start:dev
```

Check `http://localhost:3001/` and `http://localhost:3001/db-test`. The REST API base is `http://localhost:3001/api/v1`.

In a separate terminal from the repository root:

```powershell
cd a-green-culture-backend/a-green-culture-frontend
npm ci
npm run build
npm run dev
```

Open `http://localhost:5173`. Vite proxies API requests to the local backend on port 3001. Sign in with the locally seeded admin; create farmer accounts through administrator tools and register consumer accounts through the storefront. A fresh schema has no catalog or transaction records until populated through the API or UI.

## API verification

Import `a-green-culture-backend/postman/A Green Culture Backend API.postman_collection.json` into Postman. Set `adminEmail` and `adminPassword` locally to match your seeded account. Use No Environment, run in the displayed order with one iteration and a small delay (100 ms). The collection generates unique test identities and saves tokens/IDs at runtime. It creates test records: use a disposable database or backup first. Expected negative responses (e.g. 401 and 403) are valid security tests. Do not publish populated tokens or passwords. See [API reference](a-green-culture-backend/API_REFERENCE.md).

The 85 requests are prepared regression scenarios; final full live-run evidence must be verified separately. No claim of a successful fresh-clone run is made here.

## Limitations

This is a local coursework prototype, not a production service. All payments are simulations, not money transfers; no real bank or wallet credentials are collected. Delivery records are admin-managed. Basket placement uses separate order and item requests and is not atomic; simulated payment updates use a database transaction. Review existing orders before retrying failed checkout requests. No production hosting, real courier integration or automated refund system is included.
