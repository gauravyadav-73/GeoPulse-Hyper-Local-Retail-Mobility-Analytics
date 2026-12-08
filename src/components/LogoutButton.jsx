import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function LogoutButton() {
  const navigate = useNavigate();

  function handleLogout() {
    window.localStorage.removeItem("geopulse:session");
    navigate("/login", { replace: true });
  }

  return (
    <button className="logout-button" onClick={handleLogout} type="button">
      <LogOut aria-hidden="true" size={15} />
      <span>Log out</span>
    </button>
  );
}
