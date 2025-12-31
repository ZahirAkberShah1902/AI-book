# Tasks: Physical AI & Humanoid Robotics Textbook

**Input**: Design documents from `/specs/001-physical-ai-textbook/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Not explicitly requested - this is a static content site. Build validation serves as tests.

**Organization**: Tasks grouped by user story for independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

Based on plan.md Docusaurus structure:
- **Configuration**: `docusaurus.config.ts`, `sidebars.ts` at repository root
- **Content**: `docs/` with module subfolders
- **Components**: `src/components/`
- **Styling**: `src/css/`
- **Static Assets**: `static/`
- **CI/CD**: `.github/workflows/`

---

## Phase 1: Setup (Project Initialization) ✅ COMPLETE

**Purpose**: Initialize Docusaurus project with all dependencies

- [x] T001 Initialize Docusaurus 3.x project with TypeScript template in repository root
- [x] T002 Install @docusaurus/theme-mermaid for diagram support
- [x] T003 [P] Install @easyops-cn/docusaurus-search-local for search functionality
- [x] T004 [P] Configure docusaurus.config.ts with project settings per quickstart.md
- [x] T005 [P] Configure sidebars.ts with full navigation structure per data-model.md
- [x] T006 Create directory structure: docs/intro/, docs/module-1-ros2/, docs/module-2-digital-twin/, docs/module-3-isaac/, docs/module-4-vla/, docs/resources/
- [x] T007 [P] Create src/components/ directory structure with LearningObjectives/, Exercise/, CodeExample/ folders
- [x] T008 [P] Create static/img/ and static/files/ directories for assets
- [x] T009 [P] Create .github/workflows/deploy.yml for GitHub Pages deployment per research.md
- [x] T010 Create src/css/custom.css with base theme customizations

**Checkpoint**: ✅ Docusaurus builds successfully with `npm run build`

---

## Phase 2: Foundational (Shared Components & Infrastructure) ✅ COMPLETE

**Purpose**: Custom React components and base content that ALL user stories depend on

**⚠️ CRITICAL**: No content authoring can begin until custom components are ready

- [x] T011 Create LearningObjectives component in src/components/LearningObjectives/index.tsx
- [x] T012 [P] Create Exercise component in src/components/Exercise/index.tsx per data-model.md schema
- [ ] T013 [P] Create CodeExample component in src/components/CodeExample/index.tsx (optional enhancement)
- [ ] T014 [P] Add component TypeScript types in src/components/types.ts
- [x] T015 [P] Add component styles in src/css/custom.css for LearningObjectives, Exercise
- [x] T016 Create docs/intro/index.md as homepage with course overview per spec.md FR-001
- [x] T017 [P] Add favicon and logo assets in static/img/

**Checkpoint**: ✅ Custom components render correctly, homepage displays

---

## Phase 3: User Story 1 - Course Navigation and Discovery (Priority: P1) 🎯 MVP ✅ COMPLETE

**Goal**: Enable students to navigate the course structure, find content via sidebar, and search for topics

**Independent Test**: Load homepage → Browse sidebar → Use search to find "URDF" → Verify results appear within 2 seconds

### Implementation for User Story 1

- [x] T018 [US1] Configure navbar in docusaurus.config.ts with Course Content, GitHub links per FR-006
- [x] T019 [US1] Create docs/intro/week-1.mdx with Physical AI landscape overview
- [x] T020 [P] [US1] Create docs/intro/week-2.mdx with environment setup instructions
- [x] T021 [US1] Create docs/module-1-ros2/index.md with Module 1 overview and learning outcomes
- [x] T022 [P] [US1] Create docs/module-2-digital-twin/index.md with Module 2 overview
- [x] T023 [P] [US1] Create docs/module-3-isaac/index.md with Module 3 overview
- [x] T024 [P] [US1] Create docs/module-4-vla/index.md with Module 4 overview
- [x] T025 [US1] Configure local search plugin in docusaurus.config.ts with hashed index per FR-007
- [x] T026 [US1] Verify breadcrumb navigation displays on all content pages per FR-008
- [x] T027 [US1] Verify previous/next navigation appears between sequential pages per FR-009
- [ ] T028 [US1] Test mobile responsive hamburger menu works at 320px width per FR-010

**Checkpoint**: ✅ All 4 module overviews visible in sidebar, search configured, navigation works

---

## Phase 4: User Story 2 - Weekly Lesson Progression (Priority: P1) ✅ COMPLETE

**Goal**: Students can progress through weekly chapters with learning objectives, code examples, and exercises

**Independent Test**: Navigate to Week 3 → Verify learning objectives display → Find code example with syntax highlighting → Copy code successfully → See next week navigation

### Implementation for User Story 2

- [x] T029 [US2] Create docs/module-1-ros2/week-3.mdx with ROS 2 Architecture content per spec.md outline
- [x] T030 [P] [US2] Create docs/module-1-ros2/week-4.mdx with Python rclpy content
- [x] T031 [P] [US2] Create docs/module-1-ros2/week-5.mdx with URDF content
- [x] T032 [P] [US2] Create docs/module-2-digital-twin/week-6.mdx with Gazebo content
- [x] T033 [P] [US2] Create docs/module-2-digital-twin/week-7.mdx with Unity content
- [x] T034 [P] [US2] Create docs/module-3-isaac/week-8.mdx with Isaac Sim content
- [x] T035 [P] [US2] Create docs/module-3-isaac/week-9.mdx with Isaac ROS content
- [x] T036 [P] [US2] Create docs/module-3-isaac/week-10.mdx with Nav2 content
- [x] T037 [P] [US2] Create docs/module-4-vla/week-11.mdx with Whisper voice content
- [x] T038 [P] [US2] Create docs/module-4-vla/week-12.mdx with LLM planning content
- [x] T039 [P] [US2] Create docs/module-4-vla/week-13.mdx with capstone project content
- [x] T040 [US2] Add LearningObjectives component usage to all week files per FR-004
- [x] T041 [US2] Add at least one Python code example with syntax highlighting to Week 3 per FR-011
- [x] T042 [US2] Verify code copy button works on all code blocks per FR-012
- [ ] T043 [US2] Add Mermaid diagram to Week 3 for ROS 2 computation graph per FR-014 (Mermaid disabled due to SSR issue)

**Checkpoint**: ✅ All 13 weeks accessible with learning objectives, code blocks have copy buttons

---

## Phase 5: User Story 3 - Module Overview and Learning Outcomes (Priority: P2)

**Goal**: Instructors and learners can review module-level context including prerequisites and weekly breakdown

**Independent Test**: Visit Module 1 overview → Verify 3-5 learning outcomes → Check prerequisites section → See weekly breakdown table

### Implementation for User Story 3

- [ ] T044 [US3] Enhance docs/module-1-ros2/index.md with 3-5 learning outcomes per data-model.md schema
- [ ] T045 [P] [US3] Enhance docs/module-2-digital-twin/index.md with learning outcomes and prerequisites
- [ ] T046 [P] [US3] Enhance docs/module-3-isaac/index.md with learning outcomes referencing Module 1-2 as prereqs
- [ ] T047 [P] [US3] Enhance docs/module-4-vla/index.md with learning outcomes referencing Module 1-3 as prereqs
- [ ] T048 [US3] Add weekly breakdown table to all module index files per FR-005
- [ ] T049 [US3] Add estimated time commitment to each week in breakdown tables

**Checkpoint**: All 4 module overviews have learning outcomes, prerequisites, and weekly tables

---

## Phase 6: User Story 4 - Practical Exercise Completion (Priority: P2)

**Goal**: Students can complete hands-on exercises with clear objectives, steps, and verification

**Independent Test**: Find exercise in Week 4 → See objectives and prerequisites → Follow steps → Verify expected output matches

### Implementation for User Story 4

- [ ] T050 [US4] Add Exercise component to docs/module-1-ros2/week-3.mdx with ROS 2 CLI exercise per FR-016
- [ ] T051 [P] [US4] Add Exercise component to docs/module-1-ros2/week-4.mdx with rclpy publisher exercise
- [ ] T052 [P] [US4] Add Exercise component to docs/module-1-ros2/week-5.mdx with URDF modeling exercise
- [ ] T053 [P] [US4] Add Exercise component to docs/module-2-digital-twin/week-6.mdx with Gazebo simulation exercise
- [ ] T054 [P] [US4] Add Exercise component to docs/module-2-digital-twin/week-7.mdx with Unity exercise
- [ ] T055 [P] [US4] Add Exercise component to docs/module-3-isaac/week-8.mdx with Isaac Sim exercise
- [ ] T056 [P] [US4] Add Exercise component to docs/module-3-isaac/week-9.mdx with Isaac ROS exercise
- [ ] T057 [P] [US4] Add Exercise component to docs/module-3-isaac/week-10.mdx with Nav2 exercise
- [ ] T058 [P] [US4] Add Exercise component to docs/module-4-vla/week-11.mdx with Whisper exercise
- [ ] T059 [P] [US4] Add Exercise component to docs/module-4-vla/week-12.mdx with LLM exercise
- [ ] T060 [US4] Add troubleshooting tips section to all exercises per data-model.md
- [ ] T061 [US4] Add expected output code blocks to all exercises per FR-013

**Checkpoint**: All weeks 3-12 have at least one exercise with objectives, steps, and expected output

---

## Phase 7: User Story 5 - Hardware Requirements Reference (Priority: P2)

**Goal**: Students can find hardware/software requirements with minimum specs, recommendations, and alternatives

**Independent Test**: Navigate to Hardware Requirements → Find compute specs table → See software versions → Find cloud alternatives

### Implementation for User Story 5

- [ ] T062 [US5] Create docs/resources/hardware.mdx with compute requirements table per data-model.md schema
- [ ] T063 [US5] Add software requirements table with versions and installation links per FR-019
- [ ] T064 [US5] Add cloud alternatives section for GPU-intensive exercises per spec.md assumptions
- [ ] T065 [US5] Add sensor requirements table (cameras, LiDAR if applicable)
- [ ] T066 [US5] Cross-reference hardware to specific modules/weeks that need them

**Checkpoint**: Hardware page has min/recommended specs, software versions, and cloud alternatives

---

## Phase 8: User Story 6 - Code Example Interaction (Priority: P3)

**Goal**: Enhanced code interaction with expected outputs and inline explanations

**Independent Test**: View code example → Hover to see copy button → Copy code → See expected output section → Read inline comments

### Implementation for User Story 6

- [ ] T067 [US6] Add expected output blocks (using details/summary) to all code examples in Week 3 per data-model.md
- [ ] T068 [P] [US6] Add expected output blocks to code examples in Weeks 4-5
- [ ] T069 [P] [US6] Add expected output blocks to code examples in Weeks 6-7
- [ ] T070 [P] [US6] Add expected output blocks to code examples in Weeks 8-10
- [ ] T071 [P] [US6] Add expected output blocks to code examples in Weeks 11-12
- [ ] T072 [US6] Ensure all code blocks have descriptive inline comments explaining robotics concepts per FR-015
- [ ] T073 [US6] Add line highlighting to key lines in complex code examples

**Checkpoint**: All code examples have copy buttons, expected outputs, and inline comments

---

## Phase 9: User Story 7 - Assessment and Progress Tracking (Priority: P3)

**Goal**: Instructors and students have clear assessment guidelines and capstone requirements

**Independent Test**: Navigate to Assessment page → See grading rubric → Find capstone deliverables → Check module assessment sections

### Implementation for User Story 7

- [ ] T074 [US7] Create docs/resources/assessment.mdx with assessment types and weightings per FR-017
- [ ] T075 [US7] Add capstone project specification with deliverables and milestones per FR-018
- [ ] T076 [US7] Add module-specific assessment sections linking skills to evaluation
- [ ] T077 [US7] Add suggested checkpoints for self-assessment throughout 13 weeks

**Checkpoint**: Assessment page has rubrics, capstone requirements, and module assessments

---

## Phase 10: User Story 8 - Reference and Glossary Access (Priority: P3)

**Goal**: Students can look up technical terms and find curated external resources

**Independent Test**: Navigate to Glossary → Search for "VSLAM" → See definition with context → Find link to relevant week

### Implementation for User Story 8

- [ ] T078 [US8] Create docs/resources/glossary.mdx with 50+ technical terms per FR-020 and SC-008
- [ ] T079 [US8] Add anchor links to each glossary entry for direct linking per data-model.md schema
- [ ] T080 [US8] Add "See Also" cross-references from glossary entries to course sections
- [ ] T081 [US8] Create docs/resources/setup.mdx with installation instructions per FR-022
- [ ] T082 [US8] Add external resources section with curated links by topic per FR-021
- [ ] T083 [US8] Document software versions with update guidance per FR-023

**Checkpoint**: Glossary has 50+ terms with cross-references, setup guide complete

---

## Phase 11: Polish & Cross-Cutting Concerns

**Purpose**: Final quality improvements across all content

- [ ] T084 [P] Verify all internal links work with `npm run build` (broken link detection)
- [ ] T085 [P] Run Lighthouse CI for accessibility score (target 90+)
- [ ] T086 [P] Test dark/light theme toggle on all pages
- [ ] T087 Verify mobile responsiveness at 320px, 768px, 1024px, 2560px widths
- [ ] T088 [P] Add meta descriptions to all pages for SEO
- [ ] T089 [P] Optimize images in static/img/ for web (compress, appropriate sizes)
- [ ] T090 Update docusaurus.config.ts with production GitHub username/URL
- [ ] T091 Configure GitHub repository Pages settings for deployment
- [ ] T092 Run full build and deploy to verify GitHub Actions workflow
- [ ] T093 Validate quickstart.md steps work with fresh clone

---

## Dependencies & Execution Order

### Phase Dependencies

```mermaid
graph TD
    P1[Phase 1: Setup] --> P2[Phase 2: Foundational]
    P2 --> P3[Phase 3: US1 Navigation]
    P2 --> P4[Phase 4: US2 Weekly Content]
    P3 --> P5[Phase 5: US3 Module Overviews]
    P4 --> P5
    P4 --> P6[Phase 6: US4 Exercises]
    P4 --> P7[Phase 7: US5 Hardware]
    P4 --> P8[Phase 8: US6 Code Examples]
    P5 --> P9[Phase 9: US7 Assessment]
    P6 --> P9
    P4 --> P10[Phase 10: US8 Glossary]
    P9 --> P11[Phase 11: Polish]
    P10 --> P11
```

### User Story Dependencies

- **US1 (Navigation)**: Depends on Foundational - Can start immediately after Phase 2
- **US2 (Weekly Content)**: Depends on Foundational - Can run in parallel with US1
- **US3 (Module Overviews)**: Depends on US1 (module index files exist)
- **US4 (Exercises)**: Depends on US2 (week files exist to add exercises to)
- **US5 (Hardware)**: Depends on Foundational - Independent of other stories
- **US6 (Code Examples)**: Depends on US2 (code blocks exist to enhance)
- **US7 (Assessment)**: Can start after US3+US4 (references modules and exercises)
- **US8 (Glossary)**: Depends on US2 (content exists to cross-reference)

### Parallel Opportunities

**Phase 1 Parallel**:
- T003 + T004 + T005 (config files)
- T007 + T008 + T009 + T010 (directory structure)

**Phase 2 Parallel**:
- T012 + T013 + T014 + T015 (components)

**Phase 4 Parallel** (All week content files):
- T029 through T039 can ALL run in parallel (different files)

**Phase 6 Parallel** (All exercise additions):
- T050 through T059 can ALL run in parallel (different files)

---

## Parallel Example: User Story 2 Content Creation

```bash
# Launch all week content files together:
Task: "Create docs/module-1-ros2/week-3.mdx with ROS 2 Architecture content"
Task: "Create docs/module-1-ros2/week-4.mdx with Python rclpy content"
Task: "Create docs/module-1-ros2/week-5.mdx with URDF content"
Task: "Create docs/module-2-digital-twin/week-6.mdx with Gazebo content"
Task: "Create docs/module-2-digital-twin/week-7.mdx with Unity content"
# ... all 11 week files in parallel
```

---

## Implementation Strategy

### MVP First (User Stories 1-2 Only)

1. Complete Phase 1: Setup → Docusaurus builds
2. Complete Phase 2: Foundational → Components ready
3. Complete Phase 3: US1 Navigation → Can browse site
4. Complete Phase 4: US2 Weekly Content → All 13 weeks accessible
5. **STOP and VALIDATE**: Site is navigable with content - deploy MVP

### Incremental Delivery After MVP

6. Add US3 (Module Overviews) → Enhanced module landing pages
7. Add US4 (Exercises) → Hands-on learning enabled
8. Add US5 (Hardware) → Students can prepare equipment
9. Add US6 (Code Examples) → Enhanced code interaction
10. Add US7 (Assessment) → Instructors can grade
11. Add US8 (Glossary) → Reference materials complete
12. Polish → Production-ready

### Suggested MVP Scope

**For fastest time to value**: Complete Phases 1-4 (Setup + Foundational + US1 + US2)

This delivers:
- Navigable site with sidebar and search
- All 13 weeks of content accessible
- Code examples with syntax highlighting
- Mobile responsive design
- Deployable to GitHub Pages

---

## Summary

| Phase | Tasks | Parallel Opportunities |
|-------|-------|----------------------|
| Phase 1: Setup | T001-T010 (10) | 7 tasks can run in parallel |
| Phase 2: Foundational | T011-T017 (7) | 5 tasks can run in parallel |
| Phase 3: US1 Navigation | T018-T028 (11) | 4 tasks can run in parallel |
| Phase 4: US2 Weekly Content | T029-T043 (15) | 11 tasks can run in parallel |
| Phase 5: US3 Module Overviews | T044-T049 (6) | 3 tasks can run in parallel |
| Phase 6: US4 Exercises | T050-T061 (12) | 10 tasks can run in parallel |
| Phase 7: US5 Hardware | T062-T066 (5) | 0 sequential |
| Phase 8: US6 Code Examples | T067-T073 (7) | 4 tasks can run in parallel |
| Phase 9: US7 Assessment | T074-T077 (4) | 0 sequential |
| Phase 10: US8 Glossary | T078-T083 (6) | 0 sequential |
| Phase 11: Polish | T084-T093 (10) | 5 tasks can run in parallel |

**Total Tasks**: 93
**MVP Tasks** (Phases 1-4): 43
**Parallel Opportunities**: 49 tasks can run in parallel within their phases

---

## Notes

- All content follows frontmatter schemas in `contracts/frontmatter.schema.json`
- All configuration follows `contracts/docusaurus-config.schema.json`
- Week content structure follows `data-model.md` entity definitions
- Build validation (`npm run build`) serves as primary test
- Lighthouse CI validates accessibility requirements
