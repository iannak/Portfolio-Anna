import RootDocument, { metadataFor } from "../components/RootDocument";

export const metadata = metadataFor("pt");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="pt">{children}</RootDocument>;
}
