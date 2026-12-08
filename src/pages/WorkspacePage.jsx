import { Link } from "react-router-dom";
import {
  Activity,
  BarChart3,
  ChartPie,
  ClipboardCheck,
  FileText,
  LayoutDashboard,
  MapPin,
  MapPinned,
  ShoppingBag,
  Upload,
} from "lucide-react";
import LogoutButton from "../components/LogoutButton.jsx";

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { label: "Data Upload", icon: Upload, href: "/data-upload" },
  { label: "Data Preview", icon: FileText, href: "/data-preview" },
  { label: "Data Cleaning", icon: Activity, href: "/data-cleaning" },
  { label: "Data Validation", icon: ClipboardCheck, href: "/data-validation" },
  { label: "Data Analysis", icon: BarChart3, href: "/data-analysis" },
  { label: "Mobility Analysis", icon: MapPinned, href: "/mobility-analysis" },
  { label: "Retail Insights", icon: ShoppingBag, href: "/retail-insights" },
  { label: "Visualizations", icon: ChartPie, href: "/visualizations" },
  { label: "Reports", icon: FileText, href: "/reports" },
];

export default function WorkspacePage({ title, eyebrow, description, activeLabel, cards }) {
  return (
    <div className="upload-shell">
      <aside className="upload-sidebar">
        <Link aria-label="GeoPulse dashboard" className="upload-brand" to="/dashboard">
          <span className="upload-brand-mark"><MapPin aria-hidden="true" size={19} fill="currentColor" /></span>
          <span>GeoPulse</span>
        </Link>
        <p className="upload-brand-caption">Hyper-Local Retail<br />Mobility Analytics</p>
        <nav aria-label="Main navigation" className="upload-nav">
          <p className="upload-nav-heading">WORKSPACE</p>
          {navigation.map(({ label, icon: Icon, href }) => (
            <Link
              aria-current={label === activeLabel ? "page" : undefined}
              className={`upload-nav-link${label === activeLabel ? " upload-nav-link-active" : ""}`}
              key={label}
              to={href}
            >
              <Icon aria-hidden="true" size={17} /><span>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="upload-sidebar-footer">
          <span className="upload-user-avatar">SK</span>
          <span><strong>Sahana K C</strong><small>Administrator</small></span>
          <LogoutButton />
        </div>
      </aside>
      <main className="upload-main">
        <section className="upload-content">
          <div className="upload-heading">
            <p className="upload-eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
          <section className="analysis-chart-grid">
            {cards.map(({ label, value, detail }) => (
              <article className="analysis-chart-card" key={label}>
                <h2>{label}</h2>
                <strong style={{ display: "block", marginBottom: 6, fontSize: 26 }}>{value}</strong>
                <p style={{ margin: 0, color: "#817c90", fontSize: 12 }}>{detail}</p>
              </article>
            ))}
          </section>
        </section>
      </main>
    </div>
  );
}
