# Documentation organization report

## Baseline and scope

The documentation migration was merged in PR #4. The comparison below uses merge commit `601fd2c` and its first parent. It describes the paths changed by the merge, using Git metadata. The current documentation review leaves application files, scripts and generated resources unchanged.

## Changes in the merge

| Area | Observed change |
| --- | --- |
| Documentation | Markdown documents were reorganized under `docs/`. The migration map records the old and new paths. The legacy deliverables README points to the new index. |
| Presentation | `src/frontend/src/entities/competition.ts` and `src/frontend/src/screens/Competition.tsx` changed. These are application files and were not edited in this review. |
| Document generation | `scripts/build_submission.py` was added. Its behavior was not reviewed here. The Word draft remains at its existing output path. |
| Agent resources | The first-parent comparison shows 40 deletions under `.agents/skills/`. No files under that directory are tracked in the fetched main snapshot. This does not establish what exists locally. |
| Generated artifacts | The merge added files under `graphify-out/` and `planning-graph/`. Their contents and regeneration process were not validated. |

The merge also changed `README.md` and `CellGuard_Deliverables/` entries. See the [migration map](Documentation_Migration.md) for historical paths.

## Tooling directory review

| Directory | Purpose and evidence | Project relevance | Recommendation |
| --- | --- | --- | --- |
| `.agents/skills/` | The merge removed tracked skill directories with Mem0-related names. The directory is absent from the fetched main tree. | No current documentation reference was found. Local agent installations may still depend on these resources. | Review with tool users before restoring or installing anything. Check local agent configuration and `skills-lock.json` separately. |
| `graphify-out/` | Filenames indicate graph-analysis metadata, chunks and an AST cache. The contents were not inspected. | No reference was found in current Markdown documentation. Application dependency is unverified. | Review whether generated cache belongs in version control. Exclude or regenerate only after confirming the team workflow and tool dependencies. |
| `planning-graph/` | Filenames indicate a graph report, HTML view and JSON outputs. The contents were not inspected. | No reference was found in current Markdown documentation. Planning use and dependencies remain unverified. | Review with the owner. Keep a curated report if needed for collaboration; consider storing generated outputs separately. |

No executable tooling or application dependency inspection was performed. Confirm whether Codex or other development tools rely on these paths before changing their location or tracking policy.

## Preserved locations

The WIC Word draft remains at `CellGuard_Deliverables/07_Ho_so_du_thi/WIC-02-OFT-Team-DRAFT.docx` for document-generation compatibility. The official template remains at `docs/WIC-02-reference.docx`. Neither Word file was edited in this review.

## Remaining review

The [final quality review](05_Project_Documentation/Final_Quality_Review.md) records the latest documentation checks, Word draft findings and validation items still open.

- Confirm the official WIC topic, team sign-off and AI review details.
- Reconcile the Word draft with the [proposal](06_WIC_Submission/Proposal.md), then verify pagination and submission on the portal.
- Review the [external link inventory](External_Link_Review.md) for URLs requiring verification.
- Review tool dependencies before changing generated directories or agent resources.

## Corrections by document

| Document | Correction |
| --- | --- |
| `README.md` | Added the subtitle and team navigation. |
| `docs/README.md` | Linked the organization and external-link reviews. |
| `docs/Documentation_Migration.md` | Identified the map as historical. |
| `docs/Documentation_Organization_Report.md` | Distinguished merge changes from this documentation review and recorded tooling recommendations. |
| `docs/External_Link_Review.md` | Added an inventory of external URLs for manual verification. |
| `docs/00_Project_Overview/Project_Overview.md` | Clarified the display name, identifier and documented scope. |
| `docs/02_Research/Literature_Review_and_Questions.md` | Replaced the old team name in the portal reminder. |
| `docs/02_Research/Reading_Roadmap.md` | Updated member names and identified former role notes as historical. |
| `docs/05_Project_Documentation/Demo_and_Questions.md` | Replaced the former presenter list with proposed assignments for the current team. |
| `docs/06_WIC_Submission/Proposal.md` | Standardized the display name and marked the official topic as pending. |
| `docs/06_WIC_Submission/README.md` | Clarified the Word draft location and linked finalization steps. |
| `docs/06_WIC_Submission/Responsible_AI_and_Data.md` | Distinguished earlier AI records from this review and marked unconfirmed use. |
| `docs/06_WIC_Submission/Rubric_Traceability.md` | Updated section references and pending team checks. |
| `docs/06_WIC_Submission/Submission_Checklist.md` | Grouped finalization tasks by evidence, team, portal and submission status. |
| `docs/06_WIC_Submission/Submission_Readiness_Review.md` | Replaced obsolete paths and updated findings against the current documents. |
| `docs/06_WIC_Submission/Submission_Status.md` | Separated confirmed information from pending portal and formatting checks. |
| `docs/07_Team_Administration/Team_Information.md` | Standardized project naming and marked AI review details pending. |
