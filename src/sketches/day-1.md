# Day 1 sketches

## Login screen

```text
┌──────────────────────────────┐
│       [✓]                    │
│       SiteCheck              │
│       Log in to start...     │
│                              │
│       Username               │
│       [ emilys             ] │
│       Password               │
│       [ Your password    ◌ ] │
│                              │
│       [        Log in      ] │
│                              │
│ Practice users: dummyjson... │
└──────────────────────────────┘
```

The screen keeps one login surface for Day 1. A failed DummyJSON request adds an inline error panel above the fields; a successful request adds a temporary success panel. Inspection navigation is intentionally reserved for a later day.
