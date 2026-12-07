import WorkspacePage from "./WorkspacePage.jsx";

export default function Reports() {
  return (
    <WorkspacePage
      activeLabel="Reports"
      cards={[
        { label: "Monthly Summary", value: "Oct 2026", detail: "Ready to review" },
        { label: "Data Quality", value: "98.2%", detail: "Validated records" },
        { label: "Export Status", value: "Current", detail: "All source datasets included" },
      ]}
      description="Review and export analysis reports."
      eyebrow="REPORT CENTER"
      title="Reports"
    />
  );
}
