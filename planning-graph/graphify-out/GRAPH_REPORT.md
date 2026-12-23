# Graph Report - REVWIC2026-OFT  (2026-12-23)

## Corpus Check
- 1 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 16 nodes · 36 edges · 3 communities
- Extraction: 42% EXTRACTED · 58% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Project coordination
- Submission planning
- Submission planning

## God Nodes (most connected - your core abstractions)
1. `Project schedule` - 15 edges
2. `Project lead` - 7 edges
3. `Content and disclosure · 28 Dec` - 6 edges
4. `Project team` - 4 edges
5. `User discovery · 20–21 Dec` - 4 edges
6. `Proposal draft · 24 Dec` - 4 edges
7. `Rubric review · 25–26 Dec` - 4 edges
8. `Demo handoff · 27 Dec` - 4 edges
9. `Submission checks · 29 Dec` - 4 edges
10. `Submission target · 30 Dec` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Project lead` --conceptually_related_to--> `Content and disclosure · 28 Dec`  [INFERRED]
  CellGuard_Deliverables/00_Tong_quan/01_Ke_hoach_va_dau_ra.md → CellGuard_Deliverables/00_Tong_quan/01_Ke_hoach_va_dau_ra.md  _Bridges community 1 → community 2_
- `Demo handoff · 27 Dec` --conceptually_related_to--> `Content and disclosure · 28 Dec`  [INFERRED]
  CellGuard_Deliverables/00_Tong_quan/01_Ke_hoach_va_dau_ra.md → CellGuard_Deliverables/00_Tong_quan/01_Ke_hoach_va_dau_ra.md  _Bridges community 0 → community 2_
- `Project schedule` --references--> `Deadline buffer · 31 Dec`  [EXTRACTED]
  CellGuard_Deliverables/00_Tong_quan/01_Ke_hoach_va_dau_ra.md → CellGuard_Deliverables/00_Tong_quan/01_Ke_hoach_va_dau_ra.md  _Bridges community 0 → community 1_

## Communities (3 total, 0 thin omitted)

### Community 0 - "Project coordination"
Cohesion: 0.60
Nodes (6): Backend contributor, Frontend contributor, Demo handoff · 27 Dec, Project schedule, Quality review · 21–23 Dec, Post submission roadmap

### Community 1 - "Submission planning"
Cohesion: 0.53
Nodes (6): Deadline buffer · 31 Dec, User discovery · 20–21 Dec, Proposal draft · 24 Dec, Project lead, Scope and ownership review · 19 Dec, Submission target · 30 Dec

### Community 2 - "Submission planning"
Cohesion: 0.83
Nodes (4): Submission checks · 29 Dec, Content and disclosure · 28 Dec, Rubric review · 25–26 Dec, Project team

## Knowledge Gaps
- **1 isolated node(s):** `Post submission roadmap`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Project schedule` connect `Project coordination` to `Submission planning`, `Submission planning`?**
  _High betweenness centrality (0.654) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `Project lead` (e.g. with `Deadline buffer · 31 Dec` and `User discovery · 20–21 Dec`) actually correct?**
  _`Project lead` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Post submission roadmap` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Why does `Project lead` connect `Submission planning` to `Project coordination`, `Submission planning`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `Content and disclosure · 28 Dec` (e.g. with `Submission checks · 29 Dec` and `Demo handoff · 27 Dec`) actually correct?**
  _`Content and disclosure · 28 Dec` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Why does `Content and disclosure · 28 Dec` connect `Submission planning` to `Project coordination`, `Submission planning`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Project team` (e.g. with `Submission checks · 29 Dec` and `Content and disclosure · 28 Dec`) actually correct?**
  _`Project team` has 3 INFERRED edges - model-reasoned connections that need verification._