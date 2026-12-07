import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";

export default function NotFound() {
  return (
    <main className="login-page">
      <section className="login-card" style={{ gridTemplateColumns: "1fr", minHeight: "auto", maxWidth: 620 }}>
        <div className="login-form-panel" style={{ minHeight: 390 }}>
          <div className="login-form-content" style={{ textAlign: "center" }}>
            <MapPin aria-hidden="true" size={48} style={{ color: "#7042d2", margin: "0 auto 18px" }} />
            <h1 style={{ margin: "0 0 10px", fontSize: 36 }}>404</h1>
            <p style={{ color: "#817c90", marginBottom: 24 }}>This page is not on the GeoPulse map.</p>
            <Link className="sign-in-button" to="/dashboard" style={{ display: "inline-grid", textDecoration: "none" }}>
              Back to dashboard
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
