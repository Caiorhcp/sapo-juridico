import { Landing, landingMetadata } from "../../landing";

export const metadata = landingMetadata("en");

export default function Page() {
  return <Landing lang="en" />;
}
