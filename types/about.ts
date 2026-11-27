export type CredentialCategory = "Experience" | "Education";

export interface CredentialItem {
  category: CredentialCategory;
  title: string;
  organization: string;
  metric: string;
  tags?: string[];
}
