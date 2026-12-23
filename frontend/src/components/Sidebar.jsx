import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  ChartNoAxesCombined,
  ShieldAlert,
  Ship,
  Bell,
  Info
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Company Analysis", path: "/company-analysis", icon: Building2 },
  { name: "Market Overview", path: "/market-overview", icon: ChartNoAxesCombined },
  { name: "Risk Analysis", path: "/risk-analysis", icon: ShieldAlert },
  { name: "Supply Chain", path: "/supply-chain", icon: Ship },
  { name: "Alerts", path: "/alerts", icon: Bell },
  { name: "About", path: "/about", icon: Info }
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">F</div>
        <div>
          <h2>FinSight</h2>
          <p>Financial Intelligence</p>
        </div>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">MAIN MENU</p>

        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                to={item.path}
                key={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  isActive ? "nav-item active" : "nav-item"
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-footer">
        <p>Financial Risk Intelligence Platform</p>
        <span>Project Dashboard</span>
      </div>
    </aside>
  );
}

export default Sidebar;