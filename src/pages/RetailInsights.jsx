import WorkspacePage from "./WorkspacePage.jsx";

export default function RetailInsights() {
  return (
    <WorkspacePage
      activeLabel="Retail Insights"
      cards={[
        { label: "Top Location", value: "Mysuru", detail: "18.6K customer movements" },
        { label: "Best Growth", value: "+24%", detail: "Weekend retail activity" },
        { label: "Avg. Revenue", value: "$50.4K", detail: "Across active store locations" },
      ]}
      description="Identify high-performing locations and retail opportunities."
      eyebrow="BUSINESS INTELLIGENCE"
      title="Retail Insights"
    />
  );
}
