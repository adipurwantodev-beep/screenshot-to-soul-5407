import { createFileRoute } from "@tanstack/react-router";
import { BiogasApp } from "@/components/biogas-app";
import { AppStoreProvider } from "@/lib/biogas-store";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Biogas Educational App | Learn Biogas Safely" },
      {
        name: "description",
        content: "Explore beginner-friendly biogas lessons, interactive process diagrams, educational calculators, and a dedicated safety center.",
      },
      { property: "og:title", content: "Biogas Educational App | Learn Biogas Safely" },
      {
        property: "og:description",
        content: "Explore beginner-friendly biogas lessons, interactive process diagrams, educational calculators, and a dedicated safety center.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  return (
    <AppStoreProvider>
      <BiogasApp />
    </AppStoreProvider>
  );
}
