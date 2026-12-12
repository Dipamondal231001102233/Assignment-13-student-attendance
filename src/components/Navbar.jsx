import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  FileBarChart,
  BookOpen,
} from "lucide-react";

function Navbar() {
  const links = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "Students",
      path: "/students",
      icon: Users,
    },
    {
      name: "Attendance",
      path: "/attendance",
      icon: ClipboardCheck,
    },
    {
      name: "Reports",
      path: "/reports",
      icon: FileBarChart,
    },
    {
      name: "Subjects",
      path: "/subjects",
      icon: BookOpen,
    },
  ];

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="brand-icon">A</span>
        <span>AttendEase</span>
      </div>

      <div className="nav-links">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <Icon size={18} />
              <span>{link.name}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

export default Navbar;