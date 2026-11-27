# A Green Culture — React frontend

Light, data-dense agriculture marketplace and operations dashboard. React 18, TypeScript, Vite, native Fetch and CSS/SVG charts. No additional charting or styling dependencies. No mock database, fake KPIs or hardcoded credentials. It is a separate companion to the existing A Green Culture NestJS backend.

## Quick start (Windows / PowerShell)

1. Extract this ZIP alongside the existing `a-green-culture-backend` folder (not inside it).
2. Keep MySQL and the existing NestJS server running. In the **backend** VS Code terminal, if it is not already running: `npm run start:dev`. Check `http://localhost:3001/db-test`.
3. Open the **frontend** folder in VS Code (File → Open Folder). Open Terminal → New Terminal. Verify `package.json` is in this folder.
4. Run `npm install --no-audit --no-fund`.
5. Run `npm run build` to check types and produce `dist/`. If any errors occur, keep the output and resolve them before continuing.
6. Run `npm run dev`. Open `http://localhost:5173` in Chrome or Edge.
7. Sign in with the administrator, farmer or consumer credentials you already created. New consumers may register from the login screen. Farmers must be registered by an administrator.

Vite forwards `/api/*` and `/db-test` to `http://127.0.0.1:3001`. No CORS change, database import or backend rewrite is needed. If the backend port changes, edit `vite.config.ts` and restart Vite. If 5173 is occupied, close the other Vite process or adjust the port in the config. Node.js 18+ supported by Vite 6; use the existing Node 22 installation if available. The browser token is held in React memory and intentionally cleared on refresh or sign-out. JWT expiry requires signing in again. Never share credentials or tokens in GitHub or recordings.

## What each role can do

- Admin: system overview, account list and registration, farm/product editing and deletion, stock management, yield creation/deletion, order and line-item views, payment creation/lookup/mark paid, delivery creation/lookup/update, profile.
- Farmer: own farm CRUD, own product CRUD, stock editing, harvest creation/deletion, scoped analytics, catalog, profile. Farmers do not receive order, payment or user-list endpoints because the original backend does not authorize them.
- Consumer: catalog search and category filters, basket and order creation, pending order line addition, order history and details, payment and delivery lookup by ID, profile. The backend validates available stock at order-line creation.

## Dashboard metrics

Data is retrieved via the API on sign-in and on Refresh or successful writes. Charts are not sample data. The API pages the product catalog in groups of 20; the frontend retrieves all pages. Donuts show role/category/status distribution, bars show stock and harvest quantities, and date-based charts show activity on the latest 14 recorded dates. Paid order value sums only orders with status `paid`; it is not an external financial report. Stock alerts use a chosen threshold of 10 units or fewer. Quantities are summed as stored, not converted between units. The backend does not expose product stock to consumers, so the catalog does not claim live stock availability. UI records may be briefly stale until refreshed.

## Prototype limitations

- Payments and deliveries are local records; no gateway or courier integration. Existing APIs only expose GET by record ID, so the UI uses ID lookup (use ID from creation response/Postman). No fabricated full payment/delivery lists or metrics.
- Checkout creates an order then adds each line using the existing transactional endpoint. It is not one atomic cart transaction: partial orders can remain when a later line fails. Review My orders before retrying; a lost network response may still have saved a line. No cancellation/refund endpoint exists. The backend administrator records payment; a pending order can be edited until payment is recorded.
- No frontend router dependency: navigation is in React state. No production authentication cookie, deployment, or external image service. Local development proxy only; a public deployment would need a properly configured reverse proxy and security review.
- User-facing forms follow the original DTOs; the backend is the authority for validation, role and resource ownership checks.

## Smoke test checklist

1. Start backend and verify database health, then install/build/start frontend.
2. Admin login → Overview: confirm user, farm, product and order numbers against Postman/MySQL. Open Users, Orders, Payments and Deliveries; use existing test IDs for lookup.
3. Farmer login → Overview: confirm only owned farm/product/stock/yield data is shown. Create a temporary farm/product, update stock, record a harvest, then delete the temporary harvest and product/farm if not referenced. Avoid deleting your main demo data.
4. Consumer login → Marketplace: search Tomatoes, add a small quantity to the basket and place a test order. Verify total and stock deduction through the API. Review order details. This writes real local test records; do not create duplicates unnecessarily.
5. Admin login → Orders: find the test order, record a simulated payment and mark it paid; create delivery and update status. Note the payment/delivery IDs. Consumer login → look up those IDs and verify the same order.
6. Test incorrect login, invalid stock and server stopped; confirm the UI displays errors. Refresh the browser and confirm login is required.
7. Capture screenshots for documentation only after your own live verification. Do not expose passwords or JWTs. Keep the original backend Postman collection and SQL export.

## Source map

- `src/api.ts`: typed data contracts, Fetch helper, pagination, currency/date helpers.
- `src/main.tsx`: authentication, role-aware workspace, dashboard aggregations and chart components, forms and data tables.
- `src/style.css`: responsive green/cream design, CSS charts and layout.
- `vite.config.ts`: development proxy, local port configuration.
- `public/leaf.svg`: original lightweight icon; illustrations are inline SVG and produce symbols.

## Verification at packaging

TypeScript syntax transpilation checked for all three TS/TSX files; full npm install and live browser/backend checks could not run in the packaging environment because the npm registry DNS lookup failed (`EAI_AGAIN`). Run the build and smoke test locally before claiming the frontend is tested.
