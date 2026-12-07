export type ProjectTransition =
  | "clip"
  | "tilt"
  | "slide"
  | "curtain"
  | "morph"
  | "magnetic";

export interface SampleProject {
  id: string;
  title: string;
  url: string;
  previewImage: string;
  previewSlug: string;
  previewVideo?: string;
  type: string;
  tags: string[];
  description: string;
  transition: ProjectTransition;
  allowsIframe: boolean;
  iframeOrigin?: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  tools: string[];
  projectId: string;
}

export interface SocialLink {
  label: string;
  href: string;
}
