export type VisualAsset = {
  /** Public path, e.g. "/work/velocity/velocity-command-center.webp" */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** One line explaining what the interface enables. */
  caption?: string;
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  state: string;
};

export type ExperienceEntry = {
  company: string;
  title: string;
  formalTitle?: string;
  period: string;
  location?: string;
  /** One-line version for the condensed homepage timeline. */
  brief: string;
  summary: string;
  points: string[];
};

export type ResumeSkillGroup = {
  label: string;
  items: string[];
};
