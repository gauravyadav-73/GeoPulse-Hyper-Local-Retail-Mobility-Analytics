import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity, BarChart3, ChartPie, ClipboardCheck, FileText, LayoutDashboard,
  MapPin, MapPinned, ShoppingBag, Upload,
} from "lucide-react";
import LogoutButton from "../components/LogoutButton.jsx";

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { label: "Data Upload", icon: Upload, href: "/data-upload" },
  { label: "Data Preview", icon: FileText, href: "/data-preview" },
  { label: "Data Cleaning", icon: Activity, href: "/data-cleaning" },
  { label: "Data Validation", icon: ClipboardCheck, href: "/data-validation" },
  { label: "Data Analysis", icon: BarChart3, href: "/data-analysis" },
  { label: "Mobility Analysis", icon: MapPinned, href: "/mobility-analysis", active: true },
  { label: "Retail Insights", icon: ShoppingBag, href: "/retail-insights" },
  { label: "Visualizations", icon: ChartPie, href: "/visualizations" },
  { label: "Reports", icon: FileText, href: "/reports" },
];

export default function MobilityAnalysis() {
  const [area, setArea] = useState("All areas");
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
          {navigation.map(({ label, icon: Icon, href, active }) => (
            <Link aria-current={active ? "page" : undefined} className={`upload-nav-link${active ? " upload-nav-link-active" : ""}`} key={label} to={href}>
              <Icon aria-hidden="true" size={17} /><span>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="upload-sidebar-footer"><span className="upload-user-avatar">SK</span><span><strong>Sahana K C</strong><small>Administrator</small></span><LogoutButton /></div>
      </aside>
      <main className="upload-main">
        <section className="upload-content">
          <div className="upload-heading"><p className="upload-eyebrow">LOCATION INTELLIGENCE</p><h1>Mobility Analysis</h1><p>Track customer movement patterns across the city.</p></div>
          <section className="analysis-filters">
            <label><span>Area</span><select value={area} onChange={(event) => setArea(event.target.value)}><option>All areas</option><option>Residential</option><option>Commercial</option><option>Transport Hub</option></select></label>
          </section>
          <section className="analysis-chart-grid">
            {[
              ["Morning", "12,480", "+8.2%"],
              ["Afternoon", "18,760", "+12.4%"],
              ["Evening", "21,240", "+15.7%"],
            ].map(([period, value, change]) => (
              <article className="analysis-chart-card" key={period}><h2>{period}</h2><strong style={{ fontSize: 28 }}>{value}</strong><p style={{ color: "#25a873" }}>{change} movement</p></article>
            ))}
          </section>
        </section>
      </main>
    </div>
  );
}
