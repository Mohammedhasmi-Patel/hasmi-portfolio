export interface ProjectSourceCode {
  frontendUrl: string;
  backendUrl: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  sourceCode: ProjectSourceCode;
}
