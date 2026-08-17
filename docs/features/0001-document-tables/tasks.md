# Document tables implementation tasks

- Status: proposed
- Blocked by: ADR-0002 approval

1. **T1 / R1, R8, R9 — Table parser and metadata codec**
   - Add pure table types, source locator, GFM-aware row parser, metadata
     validation, and stable serialization.
   - Add parser and codec unit fixtures before editor integration.
2. **T2 / R3, R6, R7 — Pure table transformations**
   - Add row/column insert, delete, and move transformations.
   - Add width, merge/split, and header-property transformations.
   - Update coordinates and reject ambiguous operations.
3. **T3 / R2 — Insertion command**
   - Register a stable insert-table command and bounded insertion transaction.
   - Add the visual row/column picker.
4. **T4 / R3, R4 — Editor table controller**
   - Add decorations, hover controls, cell selection state, and context actions.
   - Route changes through the pure transformation layer.
5. **T5 / R5, R6, R7 — Rich layout presentation**
   - Render widths, merged regions, and header presentation from metadata.
   - Implement resize preview and one-transaction commit.
6. **T6 / all — Documentation and verification**
   - Expand `test-vault/Tables.md` with manual scenarios.
   - Record implementation decisions and deviations.
   - Run typecheck, tests, lint, build, golden fixtures, QA, and UX review.
