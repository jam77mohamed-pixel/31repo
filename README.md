# ShopKart — Module 1 & Module 2

About 30% of the shop app: login by role, then a home dashboard with charts.

```bash
npm install
npm run dev
```

## Module 1 — Login

Open `/login` and pick Admin, Manager, or Employee.

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@store.com | Admin@123 |
| Manager | manager@store.com | Manager@123 |
| Employee | employee@store.com | Employee@123 |

The email must match that desk. Wrong email shows an error.

## Module 2 — Home dashboard

After login you see summary cards, pie / donut / bar / line charts, and 50 products from DummyJSON (`fetch` GET `/products?limit=50`). Check the Network tab for that request.
