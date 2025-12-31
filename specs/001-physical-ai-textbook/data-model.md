# Data Model: Physical AI & Humanoid Robotics Textbook

**Branch**: `001-physical-ai-textbook` | **Date**: 2025-12-30

## Content Entities

This document defines the content structures used throughout the textbook. Since this is a static Docusaurus site, "entities" are MDX/Markdown files with specific frontmatter schemas.

---

### 1. Module

**Description**: A thematic grouping of weeks covering a major topic area. Serves as a landing page with learning outcomes and prerequisites.

**Location**: `docs/<module-folder>/index.md`

**Frontmatter Schema**:
```yaml
---
id: module-<number>                    # Unique identifier (e.g., "module-1")
title: "Module Title"                  # Display title
sidebar_label: "Module N: Short Title" # Sidebar display name
sidebar_position: <number>             # Order in sidebar (1, 2, 3, 4)
description: "Brief module description for SEO and previews"
---
```

**Body Structure**:
```markdown
# Module N: Title

## Overview
[2-3 paragraph introduction to the module's focus]

## Learning Outcomes
By the end of this module, you will be able to:
- [ ] Outcome 1
- [ ] Outcome 2
- [ ] Outcome 3 (3-5 outcomes)

## Prerequisites
- **Required Knowledge**: [List prior knowledge needed]
- **Prior Modules**: [Reference to previous modules if applicable]
- **Software**: [Tools that should be installed]

## Weekly Breakdown

| Week | Topic | Key Skills |
|------|-------|------------|
| Week N | Topic Title | skill1, skill2 |

## Resources
- [Official Documentation](url)
- [Reference Material](url)
```

**Validation Rules**:
- Must have exactly 3-5 learning outcomes
- Prerequisites must reference actual prior content
- Weekly breakdown must list all weeks in the module

---

### 2. Week (Chapter)

**Description**: A single week's worth of content including theoretical material, code examples, and practical exercises.

**Location**: `docs/<module-folder>/week-<number>.mdx`

**Frontmatter Schema**:
```yaml
---
id: week-<number>                      # Unique identifier (e.g., "week-3")
title: "Week N: Topic Title"           # Full title with week number
sidebar_label: "Week N: Short Title"   # Sidebar display
sidebar_position: <number>             # Position within module (1, 2, 3...)
description: "Brief description for SEO"
tags:
  - tag1                               # Topic tags for search
  - tag2
---
```

**Body Structure**:
```mdx
import LearningObjectives from '@site/src/components/LearningObjectives';
import Exercise from '@site/src/components/Exercise';

# Week N: Topic Title

<LearningObjectives objectives={[
  "Objective 1",
  "Objective 2",
  "Objective 3",
]} />

## Introduction
[Opening paragraph contextualizing the week's content]

## Section 1: Concept Name
[Theoretical content with diagrams]

### Subsection
[Detailed explanation]

```python title="example.py" showLineNumbers
# Code example with comments
```

## Section 2: Hands-On

<Exercise
  title="Exercise Title"
  difficulty="beginner|intermediate|advanced"
  duration="30-60 minutes"
  objectives={["What student will accomplish"]}
  prerequisites={["Required setup"]}
>

### Steps
1. Step one with explanation
2. Step two with code
3. Verification step

### Expected Output
```bash
Expected terminal output here
```

### Troubleshooting
- **Issue**: Solution
- **Issue**: Solution

</Exercise>

## Summary
- Key takeaway 1
- Key takeaway 2
- Key takeaway 3

## Next Steps
[Preview of next week's content and how it builds on this week]
```

**Validation Rules**:
- Must have 3-5 learning objectives at start
- Must contain at least 1 code example
- Must contain at least 1 exercise (for weeks 3+)
- Must have summary section
- Must link to next week

---

### 3. Code Example

**Description**: A syntax-highlighted code snippet with language identification, copy functionality, inline comments, and expected output.

**Implementation**: Native Docusaurus code blocks with Prism

**Syntax**:
```mdx
```python title="filename.py" showLineNumbers {2-4}
# highlighted lines 2-4
import rclpy
from rclpy.node import Node

class MyNode(Node):
    def __init__(self):
        super().__init__('my_node')  # Node name in ROS 2 graph
```

**Output Block** (follows code block):
```mdx
<details>
<summary>Expected Output</summary>

```bash
[INFO] [timestamp] [my_node]: Node initialized
```

</details>
```

**Attributes**:
| Attribute | Purpose | Example |
|-----------|---------|---------|
| `title` | Filename display | `title="publisher.py"` |
| `showLineNumbers` | Line numbers | `showLineNumbers` |
| `{n-m}` | Highlight lines | `{2-4}` |

**Supported Languages**:
- `python` - Primary ROS 2 examples
- `cpp` - C++ ROS 2 alternatives
- `yaml` - URDF, launch files, config
- `xml` - URDF, XML config
- `bash` - Terminal commands
- `json` - Configuration files

---

### 4. Exercise

**Description**: A hands-on activity with structured objectives, steps, and verification.

**Implementation**: Custom React component `<Exercise>`

**Props Schema**:
```typescript
interface ExerciseProps {
  title: string;              // Exercise title
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;           // e.g., "30-60 minutes"
  objectives: string[];       // What student will accomplish
  prerequisites: string[];    // Required setup/knowledge
  children: ReactNode;        // Exercise content (steps, code, output)
}
```

**Content Structure**:
```mdx
<Exercise
  title="Create Your First ROS 2 Publisher"
  difficulty="beginner"
  duration="45 minutes"
  objectives={[
    "Create a Python package in ROS 2",
    "Implement a publisher node",
    "Verify message transmission with ros2 topic"
  ]}
  prerequisites={[
    "ROS 2 Humble installed",
    "Workspace configured",
    "Python 3.10+"
  ]}
>

### Step 1: Create Package
```bash
cd ~/ros2_ws/src
ros2 pkg create --build-type ament_python my_publisher
```

### Step 2: Implement Publisher
[Code and explanation]

### Step 3: Build and Run
```bash
cd ~/ros2_ws
colcon build --packages-select my_publisher
source install/setup.bash
ros2 run my_publisher publisher_node
```

### Verification
Open a new terminal and run:
```bash
ros2 topic echo /my_topic
```

### Expected Output
```
data: 'Hello World: 0'
---
data: 'Hello World: 1'
```

### Troubleshooting
| Issue | Solution |
|-------|----------|
| Package not found | Ensure you sourced the workspace |
| Import error | Check Python path in setup.py |

</Exercise>
```

---

### 5. Glossary Entry

**Description**: A technical term definition with context and cross-references.

**Location**: `docs/resources/glossary.mdx`

**Data Structure** (in MDX):
```mdx
### URDF {#urdf}

**Unified Robot Description Format**

XML-based format for describing a robot's physical configuration including links, joints, visual geometry, and collision geometry.

**Context**: Used in Week 5 for humanoid robot modeling.

**Related Terms**: [Xacro](#xacro), [SDF](#sdf)

**See Also**: [Week 5: URDF for Humanoid Robots](/docs/module-1-ros2/week-5)
```

**Required Fields**:
- Term (heading with anchor)
- Full expansion (if acronym)
- Definition (1-2 sentences)
- Context (where used in course)
- Related terms (links to other glossary entries)
- See Also (links to relevant course content)

---

### 6. Hardware Requirement

**Description**: A specification item for required hardware/software.

**Location**: `docs/resources/hardware.mdx`

**Table Structure**:
```mdx
## Compute Requirements

| Category | Minimum | Recommended | Cloud Alternative |
|----------|---------|-------------|-------------------|
| CPU | 4 cores | 8+ cores | AWS EC2 t3.xlarge |
| RAM | 8 GB | 16+ GB | - |
| GPU | - | NVIDIA RTX 2060+ | AWS p3.2xlarge |
| Storage | 50 GB SSD | 100 GB SSD | EBS volume |

## Software Requirements

| Software | Version | Installation Guide | Required For |
|----------|---------|-------------------|--------------|
| Ubuntu | 22.04 LTS | [Link] | All modules |
| ROS 2 | Humble | [Installation](/docs/intro/week-2#ros2) | Modules 1-4 |
| Gazebo | Garden | [Link] | Module 2 |
```

---

### 7. Sidebar Configuration

**Description**: Navigation structure definition.

**Location**: `sidebars.ts`

**Schema**:
```typescript
import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  textbookSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'intro/index',
        'intro/week-1',
        'intro/week-2',
      ],
    },
    {
      type: 'category',
      label: 'Module 1: ROS 2',
      link: { type: 'doc', id: 'module-1-ros2/index' },
      items: [
        'module-1-ros2/week-3',
        'module-1-ros2/week-4',
        'module-1-ros2/week-5',
      ],
    },
    // ... additional modules
    {
      type: 'category',
      label: 'Resources',
      items: [
        'resources/hardware',
        'resources/glossary',
        'resources/assessment',
        'resources/setup',
      ],
    },
  ],
};

export default sidebars;
```

---

## Entity Relationships

```mermaid
graph TD
    Course[Course Overview] --> M1[Module 1: ROS 2]
    Course --> M2[Module 2: Digital Twin]
    Course --> M3[Module 3: Isaac]
    Course --> M4[Module 4: VLA]
    Course --> Resources[Resources]

    M1 --> W3[Week 3]
    M1 --> W4[Week 4]
    M1 --> W5[Week 5]

    W3 --> Code1[Code Examples]
    W3 --> Ex1[Exercises]

    Resources --> HW[Hardware Requirements]
    Resources --> GL[Glossary]
    Resources --> AS[Assessment Guidelines]

    GL -.-> W3
    GL -.-> W4
```

---

## Frontmatter Validation

All MDX files must pass frontmatter validation:

```typescript
// Expected frontmatter fields by file type
const schemas = {
  moduleIndex: ['id', 'title', 'sidebar_label', 'sidebar_position', 'description'],
  weekContent: ['id', 'title', 'sidebar_label', 'sidebar_position', 'description', 'tags'],
  resource: ['id', 'title', 'sidebar_label', 'sidebar_position'],
};
```

Files missing required frontmatter will cause build warnings.
