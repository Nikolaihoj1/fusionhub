export type ResourceType = "post-processor" | "template" | "tool-db";

export type Resource = {
  id: string;
  title: string;
  description: string;
  type: ResourceType;
  tags: string[];
  preview: string;
};

export type Guide = {
  id: string;
  title: string;
  description: string;
  readTime: string;
  level: "intermediate" | "advanced";
};

export type ForumThread = {
  id: string;
  title: string;
  category: string;
  author: string;
  replies: number;
};

export const resources: Resource[] = [
  {
    id: "doosan-mill-turn-fanuc",
    title: "doosan mill-turn fanuc.cps",
    description:
      "Custom Doosan lathe/mill-turn post processor with machine model and spindle properties.",
    type: "post-processor",
    tags: ["Fanuc", "Mill-Turn", ".cps"],
    preview:
      'description = "DR 22 CMZ - MillPoint.DK Post edit";\ncapabilities = CAPABILITY_MILLING | CAPABILITY_TURNING;\nproperties.machineModel = ["PUMA", "LYNX", "PUMA_MX"];',
  },
  {
    id: "spot-drill-tap",
    title: "Spotdrill, Drill, & Tap Hole.f3dhsm-template",
    description:
      "Multi-operation hole sequence for spot, drill, and right-hand tapping.",
    type: "template",
    tags: ["Spot/Drill/Tap", "Inches", ".f3dhsm-template"],
    preview:
      '<template strategy="drill">\n  <holeData operationType="spot" />\n  <holeData operationType="drill" />\n  <holeData operationType="rightTap" />\n</template>',
  },
  {
    id: "spot-drill-ream",
    title: "Spotdrill, Drill, & Ream Hole.f3dhsm-template",
    description:
      "Holemaking template flow for spot drilling, drilling, and precision reaming.",
    type: "template",
    tags: ["Spot/Drill/Ream", "Tolerance 0.005", ".f3dhsm-template"],
    preview:
      '<template strategy="drill">\n  <holeData operationType="spot" />\n  <holeData operationType="drill" />\n  <holeData operationType="ream" />\n</template>',
  },
];

export const guides: Guide[] = [
  {
    id: "adaptive-thin-wall",
    title: "Reduce Chatter in Adaptive on Thin-Wall Aluminum",
    description:
      "A repeatable tuning process for stepover, engagement, and lead-in choices.",
    readTime: "14 min",
    level: "advanced",
  },
  {
    id: "macro-patterns",
    title: "Post Processor Macro Patterns That Scale",
    description:
      "Reusable snippets for tool change safety, probing, and coolant management.",
    readTime: "11 min",
    level: "advanced",
  },
  {
    id: "repeat-job-system",
    title: "Template-First Workflow for Repeat Jobs",
    description:
      "Use templates and setup checklists to reduce CAM programming overhead.",
    readTime: "9 min",
    level: "intermediate",
  },
];

export const forumThreads: ForumThread[] = [
  {
    id: "adaptive-thin-wall-approach",
    title: "Best adaptive approach for thin-wall aluminum?",
    category: "Tips and Tricks",
    author: "CAMForge",
    replies: 32,
  },
  {
    id: "4th-axis-showcase",
    title: "Showcase: 4th-axis fixture workflow template",
    category: "Showcase",
    author: "AxisMinds",
    replies: 18,
  },
  {
    id: "fanuc-custom-mcodes",
    title: "Fanuc post edits for custom M-codes",
    category: "Post Tuning",
    author: "GCodeLab",
    replies: 26,
  },
];
