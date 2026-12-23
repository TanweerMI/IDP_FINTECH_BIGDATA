import { Search, Bell, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-search">
        <Search size={18} />
        <input type="text" placeholder="Search companies, reports..." />
      </div>

      <div className="navbar-right">
        <button className="icon-button" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="user-profile">
          <UserCircle size={25} />
          <span>Analyst</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;