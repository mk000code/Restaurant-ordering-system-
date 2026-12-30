# Software metrics

## 1. Size (non-blank lines, measured)
| File | LOC |
|---|---|
| App.jsx | 35 |
| Admin.jsx | 42 |
| Kitchen.jsx | 21 |
| Login.jsx | 33 |
| Menu.jsx | 52 |
| Track.jsx | 10 |
| Waiter.jsx | 9 |
| main.jsx | 4 |
| store.js | 36 |
| **JavaScript total** | **242** |
| styles.css | 51 |

Many lines are long, so LOC understates the amount of logic.

## 2. Cyclomatic complexity (ESLint)
141 functions, average 1.88, maximum 13.

| Function | File and line | Complexity |
|---|---|---|
| Async arrow function | Login.jsx:7 | 13 |
| Function App | App.jsx:9 | 13 |
| Function Dish | Menu.jsx:3 | 10 |
| Function Menu | Menu.jsx:15 | 9 |
| Arrow function | Menu.jsx:32 | 7 |
| Arrow function | Menu.jsx:23 | 7 |

Values above 10 are candidates for splitting into smaller functions.

## 3. Function points (estimate)
| Type | Count | Weight (simple/average) | FP |
|---|---|---|---|
| External inputs | 15 | 3 | 45 |
| External outputs | 3 | 4 | 12 |
| External inquiries | 5 | 3 | 15 |
| Internal logical files | 5 | 7 | 35 |
| External interface files | 0 | 5 | 0 |
| **Unadjusted FP** | | | **107** |

Assumed total of general system characteristics = 30, so VAF = 0.65 + 0.01 x 30 = 0.95 and **adjusted FP = 101.65**.

## 4. Basic COCOMO, organic (model estimate, not actual effort)
KLOC = 0.242. Effort = 2.4 x KLOC^1.05 = **0.54 person-months**. Time = 2.5 x Effort^0.38 = **1.98 months**.

## 5. Testing metrics (measured)
| Metric | Value |
|---|---|
| Tests executed / passed | 8 / 8 (100%) |
| Lines coverage | 88.84% |
| Statements coverage | 88.84% |
| Branches coverage | 72.67% |
| Functions coverage | 50% |

The Waiter screen has no tests.

## 6. Requirement coverage
17 of 36 implemented, 14 partial, 5 not implemented.
