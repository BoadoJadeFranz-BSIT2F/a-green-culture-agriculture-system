# A Green Culture — Frontend

React, TypeScript and Vite frontend for the agricultural marketplace and role-based dashboards. See the [repository README](../../README.md) for full setup.

From this directory, run `npm ci`, `npm run build`, then `npm run dev`. Open `http://localhost:5173` while the NestJS backend is running on port 3001. The Vite development proxy forwards API requests to the backend.

The consumer storefront includes a basket, purchase tickets showing product names and payment/delivery status, optional simulated payment and saved fictional provider selections. Farmer and administrator dashboards retrieve operational records from the REST API. No real financial credentials are required. Basket placement is not atomic; review existing orders before retrying a failed checkout. Delivery records are managed by administrators.
