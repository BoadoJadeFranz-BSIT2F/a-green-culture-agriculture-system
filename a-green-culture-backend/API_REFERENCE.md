# API reference

Base URL: `http://localhost:3001/api/v1` (health checks are outside the prefix).
Protected endpoints require `Authorization: Bearer <token>`. All bodies use JSON.

| Method | Path | Example actor | Success |
|---|---|---|---|
| GET | `/` | public | 200 |
| GET | `/db-test` | public | 200 |
| POST | `/auth/register` | public | 201 |
| POST | `/auth/login` | public | 200 |
| GET | `/auth/protected` | consumer | 200 |
| GET | `/users/:id` | consumer | 200 |
| GET | `/users/me/demo-payment-methods` | consumer only | 200 |
| PUT | `/users/me/demo-payment-methods` | consumer only | 200 |
| GET | `/products` | public | 200 |
| POST | `/users` | admin | 201 |
| GET | `/users` | admin | 200 |
| POST | `/farms` | farmer | 201 |
| GET | `/farms` | farmer | 200 |
| GET | `/farms/:id` | farmer | 200 |
| PUT | `/farms/:id` | farmer | 200 |
| DELETE | `/farms/:id` | farmer | 204 |
| POST | `/products` | farmer | 201 |
| GET | `/products/:id` | public | 200 |
| PATCH | `/products/:id` | farmer | 200 |
| DELETE | `/products/:id` | farmer | 204 |
| GET | `/inventories` | farmer | 200 |
| GET | `/inventories/:id` | farmer | 200 |
| PATCH | `/inventories/:id` | farmer | 200 |
| POST | `/orders` | consumer | 201 |
| POST | `/order-details` | consumer | 201 |
| GET | `/orders/:id/order-details` | consumer | 200 |
| GET | `/orders/:id` | consumer | 200 |
| GET | `/orders` | consumer | 200 |
| GET | `/orders/tickets` | consumer only | 200 |
| POST | `/orders/:id/demo-payment` | consumer owner only | 200 |
| POST | `/payments` | admin | 201 |
| PATCH | `/payments/:id/paid` | admin | 200 |
| GET | `/payments/:id` | consumer | 200 |
| POST | `/deliveries` | admin | 201 |
| PATCH | `/deliveries/:id` | admin | 200 |
| GET | `/deliveries/:id` | consumer | 200 |
| POST | `/yield-records` | farmer | 201 |
| GET | `/yield-records` | farmer | 200 |
| DELETE | `/yield-records/:id` | farmer | 204 |

The actor column shows the Postman example, not the complete permission matrix. See controller `@Roles` and service ownership checks. Request bodies, example status assertions, and demo sequence are in the Postman collection.

Common errors: 400 invalid input, 401 missing/invalid JWT, 403 wrong role/owner, 404 missing resource, 409 duplicate or state conflict, 429 rate limit.

## Consumer purchase tickets
`GET /api/v1/orders/tickets` uses the authenticated consumer ID; returns only that account’s orders with product names, line quantities/subtotals, payment (or null), and delivery (or null). No reference number or body is needed. 401 without valid JWT; 403 for non-consumer roles. Existing admin payment and delivery route signatures are retained. The system additionally allows admin delivery creation for unpaid demo cash-on-delivery orders. Empty orders, unrecorded payments and unscheduled deliveries remain visible as explicit states.


## Optional simulated payments

- `GET /users/me/demo-payment-methods`: returns `{ "bankProvider": null, "walletProvider": null }` for an account with no preferences.
- `PUT /users/me/demo-payment-methods`: body `{ "bankProvider": "Demo Rural Bank", "walletProvider": "Demo Green Wallet" }`. Bank choices: `Demo Rural Bank`, `Demo Community Bank`; wallet choices: `Demo Green Wallet`, `Demo Farm Wallet`. Set either field to `null` to remove it; both `null` clears the stored row. Only predefined fictitious labels are accepted, no actual financial credentials. Account is determined by the JWT.
- `POST /orders/:id/demo-payment`: body `{ "method": "bank" }` (or `e_wallet`, `cod`). Consumer owner only. No amount, user ID, provider or credentials accepted from the client. Bank and wallet payments are simulated as paid; a saved provider is used if configured, otherwise a generic demo method is used. COD creates a pending payment and changes order to `awaiting_payment`. An administrator can arrange delivery and later use the existing `PATCH /payments/:id/paid` after fictional cash collection.
- Example bank response (illustrative): `{ "orderId": 4, "orderStatus": "paid", "payment": { "paymentId": 6, "orderId": 4, "paymentMethod": "Demo Rural Bank", "paymentStatus": "paid", "paymentDate": "2026-11-27", "amount": "125.00" } }`.
- A preexisting non-COD pending payment can be changed into a demo payment, provided no delivery exists. Already paid, arranged COD or otherwise nonpayable orders return 409. Empty/zero-value orders or unsupported methods return 400; nonowners and wrong roles return 403. Changes to order and payment occur in one database transaction. Payment amount comes from the stored order and is checked against line subtotals.
- Existing `/orders`, `/order-details`, `/payments`, `/deliveries` endpoints continue to work without saving any preferences or using the new demo-payment route. Existing administrator payment workflows remain available.
- `demo_payment_preferences` is an optional one-to-zero-or-one table: `userId` PK/FK to `users`, nullable `bankProvider`, nullable `walletProvider`. It stores only fictional provider selections. For a fresh database, use `database/schema.sql`, which includes this table.
- Consumer My Orders merges products, payment, and delivery via the tickets endpoint. Delivery records remain admin-managed; no actual money transfer, courier or financial provider integration. Basket placement still uses separate original order and line-item requests; atomic payment does not make the entire basket checkout atomic.

**System totals:** 39 REST routes (including two diagnostic routes), 10 tables, 85 prepared Postman requests. Run the collection in its displayed order on a backup/test database. The optional demo payment scenarios are in the final folder.
