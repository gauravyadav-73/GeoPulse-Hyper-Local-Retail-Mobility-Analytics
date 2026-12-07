import WorkspacePage from "./WorkspacePage.jsx";

export default function Visualizations() {
  return (
    <WorkspacePage
      activeLabel="Visualizations"
      cards={[
        { label: "Footfall Chart", value: "48.7K", detail: "Customer movements this month" },
        { label: "Area Distribution", value: "4 areas", detail: "Residential, commercial, transport, and other" },
        { label: "Data Coverage", value: "125", detail: "Retail locations represented" },
      ]}
      description="Explore visual summaries of mobility and retail activity."
      eyebrow="ANALYTICS VIEW"
      title="Visualizations"
    />
  );
}
