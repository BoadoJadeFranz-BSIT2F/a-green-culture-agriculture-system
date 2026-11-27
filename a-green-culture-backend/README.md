# A Green Culture — Backend

NestJS, TypeORM and MySQL REST API. See the [repository README](../README.md) for fresh database initialization, environment configuration, admin seeding and startup. See [API reference](API_REFERENCE.md) for endpoint details. The complete schema is `database/schema.sql`. The collection in `postman/` contains the prepared regression tests. Do not commit local `.env` files or populated Postman exports.

Run `npm install`, `npm run seed:admin` (after database setup and local configuration), `npm run build`, and `npm run start:dev` from this directory. The backend listens on `127.0.0.1:3001` by default.
