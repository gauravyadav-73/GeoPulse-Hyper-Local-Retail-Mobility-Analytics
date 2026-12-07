import WorkspacePage from "./WorkspacePage.jsx";

export default function Profile() {
  return (
    <WorkspacePage
      activeLabel=""
      cards={[
        { label: "Full Name", value: "Sahana K C", detail: "Workspace administrator" },
        { label: "Role", value: "Administrator", detail: "Full dashboard access" },
        { label: "Account", value: "Active", detail: "Profile settings are local to this demo" },
      ]}
      description="View your GeoPulse account information."
      eyebrow="ACCOUNT"
      title="Profile"
    />
  );
}
