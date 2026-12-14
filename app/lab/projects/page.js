import LabProjectsClient from "./LabProjectsClient";

// MOCKUP preview of the App Library Projects section. Not linked from the
// site, and kept out of search results.
export const metadata = {
  title: "Projects: App Library mockup",
  robots: { index: false, follow: false },
};

export default function LabProjectsPage() {
  return <LabProjectsClient />;
}
