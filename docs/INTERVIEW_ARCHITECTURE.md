# Interview Architecture Explanation

The application is divided into three layers:

1. **UI layer** — React components and pages.
2. **API layer** — `src/services/api.ts`, which centralizes HTTP calls.
3. **Data layer** — JSON Server backed by `db.json`.

This is deliberately a mock backend architecture. It demonstrates separation of concerns while keeping the assessment easy to run locally.

## Business-rule placement

- UI: immediate validation and user feedback.
- API/backend: authoritative validation in a production implementation.
- Database: uniqueness and integrity constraints in a production database.
- Checkout: stock must be revalidated immediately before order creation.

## Important interview statement

“JSON Server is intentionally used as a mock REST backend. I separated the database and API layer so replacing it with Node.js/Express, Java/Spring Boot, or another backend would not require redesigning the frontend.”
