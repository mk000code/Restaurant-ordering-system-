# Design document

## 1. Architecture
Client-side React application. There is no backend; the SRS server, database and payment gateway are future work.

```mermaid
flowchart TB
 UI[React screens: Menu, Track, Waiter, Kitchen, Admin, Login] --> App[App.jsx: navigation and access]
 UI --> Store[store.js: useStore]
 Store --> LS[(Browser localStorage)]
```

## 2. Use cases
```mermaid
flowchart LR
 C[Customer] --> a([Browse menu]) & b([Place order]) & c([Track order])
 W[Waiter] --> d([Serve order]) & e([Collect payment]) & f([Cancel new order])
 K[Kitchen] --> g([Update status]) & h([Change stock])
 A[Admin] --> i([Manage menu, tables, staff]) & j([View sales, refund])
```

## 3. Data flow
```mermaid
flowchart LR
 C[Customer] -->|cart| P1(Place order) -->|order| D1[(Orders)]
 D2[(Menu)] --> P1
 D1 --> P2(Prepare and serve) -->|status| D1
 D1 -->|status| C
 D1 --> P3(Sales report) --> A[Admin]
```

## 4. Data model
```mermaid
erDiagram
 ORDER ||--|{ ORDER_LINE : contains
 MENU_ITEM ||--o{ ORDER_LINE : "ordered as"
 CUSTOMER |o--o{ ORDER : places
 TABLE |o--o{ ORDER : "served at"
 MENU_ITEM { int id
 string name
 string cat
 int price
 bool out }
 ORDER { int id
 string type
 string status
 int total
 bool paid }
 ORDER_LINE { int qty
 int price
 string extra }
 CUSTOMER { string username
 string hash }
 STAFF { string username
 string role
 string hash }
```

## 5. Order states
```mermaid
stateDiagram-v2
 [*] --> Received
 Received --> Preparing
 Preparing --> Ready
 Ready --> Served
 Served --> Completed: payment received
 Received --> Cancelled: waiter cancels
 Completed --> [*]
 Cancelled --> [*]
```

## 6. Sequence: placing an order
```mermaid
sequenceDiagram
 Customer->>Menu: Place order
 Menu->>Menu: Validate cart, table, payment
 Menu->>Store: Save order
 Menu-->>Customer: Tracking screen
 Kitchen->>Store: Update status
 Store-->>Customer: New status
```

## 7. User interface
Menu with order panel, Track order, Waiter cards, Kitchen status columns, Admin dashboard, and sign-in forms. Theme: cream, deep green and gold, responsive, with light and dark modes.

## 8. Security design
Role-based screens, salted SHA-256 password hashes and a 5-minute lock after 5 failures. All checks run in the browser, so this is demonstration-level only.
