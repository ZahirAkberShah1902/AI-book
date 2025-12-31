import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  textbookSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'intro/intro',
        'intro/week-1',
        'intro/week-2',
      ],
    },
    {
      type: 'category',
      label: 'Module 1: ROS 2',
      link: { type: 'doc', id: 'module-1-ros2/module-1' },
      items: [
        'module-1-ros2/week-3',
        'module-1-ros2/week-4',
        'module-1-ros2/week-5',
      ],
    },
    {
      type: 'category',
      label: 'Module 2: Digital Twin',
      link: { type: 'doc', id: 'module-2-digital-twin/module-2' },
      items: [
        'module-2-digital-twin/week-6',
        'module-2-digital-twin/week-7',
      ],
    },
    {
      type: 'category',
      label: 'Module 3: NVIDIA Isaac',
      link: { type: 'doc', id: 'module-3-isaac/module-3' },
      items: [
        'module-3-isaac/week-8',
        'module-3-isaac/week-9',
        'module-3-isaac/week-10',
      ],
    },
    {
      type: 'category',
      label: 'Module 4: VLA',
      link: { type: 'doc', id: 'module-4-vla/module-4' },
      items: [
        'module-4-vla/week-11',
        'module-4-vla/week-12',
        'module-4-vla/week-13',
      ],
    },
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
