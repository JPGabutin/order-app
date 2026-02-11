# order-app

- A simple UI for the Order API

## Structure

```
src/
+-- App.tsx
+-- components/
|   +-- OrderForm.tsx
+-- api/
|   +-- submitOrder.ts
+-- types/
    +-- order.ts
```

## Key design decisions and tradeoffs

| Decision | Reason | Tradeoffs |
| ---- | ---- | ---- |
| Minimal structure | Application only has one screen and feature | Less scalable; Need to change structure when growing |
| Separate api layer | Keeps network logic out of UI components | Slightly more boilerplate |

## Future improvements

1. Reusable components
