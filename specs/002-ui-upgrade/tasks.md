# Tasks: Docusaurus UI Upgrade

**Input**: Design documents from `/specs/002-ui-upgrade/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/
**Tests**: None requested - focus on implementation

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and CSS structure foundation

- [x] T001 Create src/theme/ directory structure for swizzled components
- [x] T002 [P] Create empty Layout.tsx in src/theme/Layout.tsx for custom layout wrapper
- [x] T003 [P] Create empty Navbar.tsx in src/theme/Navbar.tsx for custom navbar
- [x] T004 [P] Create empty Sidebar.tsx in src/theme/Sidebar.tsx for custom sidebar
- [x] T005 [P] Create empty TOC.tsx in src/theme/TOC.tsx for table of contents
- [x] T006 Read existing src/css/custom.css and backup if needed

**Checkpoint**: Setup complete - foundational CSS work can begin

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Base CSS variables and theme foundation that ALL user stories depend on

**CRITICAL**: All user story implementation depends on this phase being complete

- [x] T007 Create color palette CSS variables in src/css/custom.css for light mode (primary, secondary, text, background, surface, codeBackground per data-model.md)
- [x] T008 Create dark mode color palette CSS variables in src/css/custom.css (using [data-theme='dark'] selector per research.md)
- [x] T009 Create typography CSS variables in src/css/custom.css (--ifm-font-size-base: 18px, --ifm-line-height-base: 1.7, --ifm-leading: 1.7, --ifm-spacing-horizontal: 2rem)
- [x] T010 Create code block CSS variables in src/css/custom.css (--ifm-code-font-size: 90%, --ifm-code-background)
- [x] T011 Create CSS transition variables in src/css/custom.css for smooth theme switching (--ifm-transition-fast: 200ms, --ifm-transition-slow: 300ms)
- [x] T012 Create reduced-motion preference CSS in src/css/custom.css using @media (prefers-reduced-motion: reduce)

**Checkpoint**: Foundational CSS complete - all user stories can now be implemented

---

## Phase 3: User Story 1 - Read Technical Content Comfortably (Priority: P1) MVP

**Goal**: Optimal typography, code blocks, and visual hierarchy for long-form reading

**Independent Test**: Open any documentation page and verify text has 1.7 line height, 18px base size, adequate paragraph spacing, and code blocks have distinct background and syntax highlighting

- [x] T013 [US1] Verify typography CSS variables in src/css/custom.css meet FR-001 (1.6-1.8 line height, minimum 16px body text)
- [x] T014 [US1] Create heading hierarchy CSS in src/css/custom.css for H1-H6 with consistent sizing and weight differences (FR-003)
- [x] T015 [US1] Create paragraph spacing CSS in src/css/custom.css with minimum 1em margin between paragraphs
- [x] T016 [US1] Style code blocks in src/css/custom.css with distinct background, monospace font, and syntax-appropriate appearance (FR-002)
- [x] T017 [US1] Create inline code styling in src/css/custom.css with appropriate padding and background
- [x] T018 [US1] Run visual verification: open a long documentation page, verify comfortable reading experience for 5+ minutes

**Checkpoint**: User Story 1 complete - typography and code blocks optimized for reading

---

## Phase 4: User Story 2 - Navigate Documentation Efficiently (Priority: P1)

**Goal**: Clear sidebar, TOC, and breadcrumb navigation with active state highlighting

**Independent Test**: Navigate through documentation hierarchy and verify current page is highlighted, TOC shows position, breadcrumbs display full path

- [x] T019 [US2] Create sidebar active item CSS in src/css/custom.css with distinct background color and left border (FR-005)
- [x] T020 [US2] Create sidebar hover feedback CSS in src/css/custom.css with color change or background shift (FR-012)
- [x] T021 [US2] Create TOC active heading CSS in src/css/custom.css with color highlight and left border (FR-006)
- [x] T022 [US2] Create breadcrumb styling CSS in src/css/custom.css for current page emphasis (FR-007)
- [x] T023 [US2] Create TOC hover feedback CSS in src/css/custom.css for interactive elements
- [x] T024 [US2] Run navigation test: verify sidebar shows active state, TOC highlights current section, breadcrumbs show full path

**Checkpoint**: User Story 2 complete - navigation elements clearly show location and provide feedback

---

## Phase 5: User Story 3 - Use Site on Mobile Devices (Priority: P1)

**Goal**: Responsive single-column layout without horizontal scrolling on mobile

**Independent Test**: Resize browser to <768px, verify single-column view, readable text, accessible navigation drawer

- [x] T025 [US3] Create mobile breakpoint CSS in src/css/custom.css at 768px for single-column layout (FR-008)
- [x] T026 [US3] Adjust font size for mobile in src/css/custom.css (minimum 16px body text)
- [x] T027 [US3] Adjust spacing for mobile in src/css/custom.css with reduced horizontal margins
- [x] T028 [US3] Create code block horizontal scroll CSS in src/css/custom.css with overflow-x: auto
- [x] T029 [US3] Test mobile navigation: verify hamburger menu works, sidebar accessible via drawer pattern (FR-009)
- [x] T030 [US3] Test orientation change: verify layout adapts without page refresh
- [x] T031 [US3] Verify no horizontal scroll on mobile widths (320px-767px)

**Checkpoint**: User Story 3 complete - mobile experience is responsive and readable

---

## Phase 6: User Story 4 - Switch Between Light and Dark Modes (Priority: P2)

**Goal**: Smooth theme toggle with preference persistence and system preference support

**Independent Test**: Toggle theme, verify smooth <300ms transition, verify preference persists across sessions

- [x] T032 [US4] Verify color mode configuration in docusaurus.config.ts (already configured per contracts/README.md)
- [x] T033 [US4] Create theme transition CSS in src/css/custom.css with 300ms ease transitions (SC-004)
- [x] T034 [US4] Verify dark mode color palette in src/css/custom.css maintains contrast (FR-004)
- [x] T035 [US4] Test theme toggle: verify smooth transition under 300ms
- [x] T036 [US4] Test theme persistence: toggle theme, refresh page, verify preference remembered
- [x] T037 [US4] Test system preference: set OS to dark mode, verify site defaults to dark
- [x] T038 [US4] Verify all elements (code blocks, sidebars, inline elements) use appropriate dark colors

**Checkpoint**: User Story 4 complete - theme switching works smoothly with preference persistence

---

## Phase 7: User Story 5 - Interact with Enhanced UI Elements (Priority: P2)

**Goal**: Subtle hover states, transitions, and focus indicators on all interactive elements

**Independent Test**: Hover over links, buttons, navigation items; verify visual feedback in <100ms

- [x] T039 [US5] Create link hover CSS in src/css/custom.css with color shift or underline (FR-012)
- [x] T040 [US5] Create button hover CSS in src/css/custom.css with subtle background or shadow change
- [x] T041 [US5] Create code block hover CSS in src/css/custom.css with subtle border or shadow (SC-005)
- [x] T042 [US5] Create navbar item hover CSS in src/css/custom.css with visual feedback
- [x] T043 [US5] Test hover feedback timing: verify response in under 100ms
- [x] T044 [US5] Verify transitions are smooth but not distracting

**Checkpoint**: User Story 5 complete - interactive elements provide purposeful feedback

---

## Phase 8: User Story 6 - Access All Content Equally (Priority: P2)

**Goal**: WCAG 2.1 AA accessibility compliance with keyboard navigation and screen reader support

**Independent Test**: Navigate using keyboard only; verify all interactive elements reachable with visible focus; run axe-core audit

- [x] T046 [US6] Create visible focus indicators CSS in src/css/custom.css for all interactive elements (FR-013)
- [x] T047 [US6] Create skip-to-content link CSS in src/css/custom.css for keyboard users
- [x] T048 [US6] Verify contrast ratios in src/css/custom.css meet WCAG 2.1 AA (4.5:1 normal text, 3:1 large text) (FR-004, SC-006)
- [x] T049 [US6] Test keyboard navigation: verify all links/buttons reachable within 10 tab presses (SC-007)
- [x] T050 [US6] Run axe-core accessibility audit on homepage and documentation pages
- [x] T051 [US6] Fix any accessibility violations found by axe-core
- [x] T052 [US6] Verify reduced-motion CSS works correctly (already in T012)

**Checkpoint**: User Story 6 complete - site is accessible to keyboard and screen reader users

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that enhance all user stories, edge case handling, final validation

- [x] T053 [P] Test edge case: zoom levels 125%-150% without horizontal scroll
- [x] T054 [P] Test edge case: very long sidebar navigation with scrolling
- [x] T055 [P] Test edge case: wide content (tables, diagrams) with horizontal scroll
- [x] T056 [P] Test edge case: no-JS mode content readability
- [x] T057 Run Lighthouse accessibility audit, verify score 100
- [x] T058 Run browser DevTools accessibility audit, verify no violations
- [x] T059 [P] Take screenshots of light mode and dark mode for documentation
- [x] T060 Update quickstart.md with any new workflow discoveries

---

## Dependencies & Execution Order

### Phase Dependencies

| Phase | Depends On | Blocks |
|-------|------------|--------|
| Setup (1) | None | Foundational |
| Foundational (2) | Setup | All User Stories |
| User Story 1 (3) | Foundational | Polish |
| User Story 2 (4) | Foundational | Polish |
| User Story 3 (5) | Foundational | Polish |
| User Story 4 (6) | Foundational | Polish |
| User Story 5 (7) | Foundational | Polish |
| User Story 6 (8) | Foundational | Polish |
| Polish (9) | All stories | Release |

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational - No dependencies on other stories
- **User Story 2 (P1)**: Can start after Foundational - Can be done in parallel with US1, US3
- **User Story 3 (P1)**: Can start after Foundational - Can be done in parallel with US1, US2
- **User Story 4 (P2)**: Can start after Foundational - Depends on dark mode CSS (T008)
- **User Story 5 (P2)**: Can start after Foundational - Independent of other stories
- **User Story 6 (P2)**: Can start after Foundational - Can be done in parallel

### Within Each User Story

- CSS styling tasks marked [P] can run in parallel
- All verification tasks should run after implementation tasks
- Polish phase should run after all stories complete

### Parallel Opportunities

| Phase | Parallel Tasks |
|-------|----------------|
| Setup | T002, T003, T004, T005, T006 |
| Foundational | T007, T008, T009, T010, T011, T012 |
| User Story 1 | All CSS tasks can run in parallel |
| User Story 2 | T019, T020, T021, T022, T023 |
| User Story 3 | T025, T026, T027, T028 |
| User Story 4 | T032, T033, T034 (CSS), then tests |
| User Story 5 | T039, T040, T041, T042 |
| User Story 6 | T046, T047, T048 (CSS), then tests |
| Polish | T053, T054, T055, T059 |

---

## Parallel Example: User Story 1 Implementation

```bash
# Launch all CSS tasks for User Story 1 together:
Task: "Create heading hierarchy CSS in src/css/custom.css for H1-H6"
Task: "Create paragraph spacing CSS in src/css/custom.css"
Task: "Style code blocks in src/css/custom.css"
Task: "Create inline code styling in src/css/custom.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. MVP delivers: Typography optimized for long-form reading

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Typography optimized (MVP!)
3. Add User Story 2 → Test independently → Navigation enhanced
4. Add User Story 3 → Test independently → Mobile responsive
5. Add User Story 4 → Test independently → Dark mode
6. Add User Story 5 → Test independently → Interactive feedback
7. Add User Story 6 → Test independently → Accessibility
8. Polish → Final release

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (Typography)
   - Developer B: User Story 2 (Navigation) + User Story 3 (Mobile)
   - Developer C: User Story 4 (Dark Mode) + User Story 5 (Interactions)
3. Developer D: User Story 6 (Accessibility) can be done in parallel
4. All stories complete → Polish together

---

## Summary

| Metric | Count |
|--------|-------|
| Total Tasks | 60 |
| Setup Tasks | 6 |
| Foundational Tasks | 6 |
| User Story 1 Tasks | 6 |
| User Story 2 Tasks | 6 |
| User Story 3 Tasks | 7 |
| User Story 4 Tasks | 7 |
| User Story 5 Tasks | 6 |
| User Story 6 Tasks | 7 |
| Polish Tasks | 8 |
| Parallelizable Tasks | 25+ |

### MVP Scope

User Story 1 alone delivers significant value: typography optimized for long-form reading. Complete Phases 1-3 to get MVP.

### Recommended Execution Order

1. Setup (1 developer, ~10 min)
2. Foundational (1 developer, ~15 min)
3. User Stories 1-3 can run in parallel (3 developers or sequential P1 priority)
4. User Stories 4-6 can run in parallel after Foundational
5. Polish at the end

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- All CSS work in src/css/custom.css unless component swizzle needed
- Component swizzles (src/theme/*.tsx) only if CSS insufficient per research.md
