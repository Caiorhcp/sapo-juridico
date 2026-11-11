import { BASE_METADATA, RootHtml, VIEWPORT } from "../root-html";

export const metadata = BASE_METADATA;
export const viewport = VIEWPORT;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootHtml lang="pt-BR">{children}</RootHtml>;
}
