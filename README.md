# Hyper Route Manager Web Client

React + TypeScript dashboard showing live order counts per state.

## Run

1. Start Postgres, Kafka and Hyper-Route-Order-Service (port 8081).
2. `npm install`
3. `npm run dev`, then open http://localhost:5173

## Data source

| Endpoint | Use |
|---|---|
| `GET /api/orders/status-counts` | Initial load and fallback while disconnected |
| `WS /ws/order-status` | Live updates |

The Vite dev server proxies both to the order service. A production build needs a
reverse proxy that does the same, and the site's origin added to
`app.websocket.allowed-origins` in the order service.
