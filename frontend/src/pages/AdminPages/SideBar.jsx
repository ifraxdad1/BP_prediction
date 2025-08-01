import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  BarChart,
  ChevronDown,
  ChevronUp,
  Database,
  BarChart4,
  Users,
  UserPlus,
  UserCheck,
} from "lucide-react";

const Sidebar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null); // 'dashboard' | 'user' | null

  const toggleDropdown = (menu) => {
    setActiveDropdown((prev) => (prev === menu ? null : menu));
  };

  const closeDropdown = () => setActiveDropdown(null);

  const links = [
    { name: "Description", path: "/admin/description", icon: FileText },
    { name: "Report", path: "/admin/report", icon: BarChart },
  ];

  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-white dark:bg-neutral-900 px-4 py-6 space-y-4 shadow-lg z-50 text-sm">
      <h1 className="text-base font-extrabold mb-6 tracking-wide text-primary">
        BPP System
      </h1>

      <nav className="flex flex-col space-y-3">

        {/* Dashboard Dropdown */}
        <div>
          <div
            className="flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer hover:bg-primary/10 dark:hover:bg-white/10 transition"
            onClick={() => toggleDropdown("dashboard")}
          >
            <NavLink
              to="/admin/admindash"
              className={({ isActive }) =>
                `flex items-center gap-3 font-medium ${isActive
                  ? "text-black dark:text-white bg-primary/10 rounded-lg px-2 py-1"
                  : "text-primary dark:text-white"
                }`
              }
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </NavLink>
            {activeDropdown === "dashboard" ? (
              <ChevronUp className="w-4 h-4 text-primary dark:text-white" />
            ) : (
              <ChevronDown className="w-4 h-4 text-primary dark:text-white" />
            )}
          </div>

          {activeDropdown === "dashboard" && (
            <div className="ml-6 mt-1 space-y-1">
              <NavLink
                to="/admin/dataset-chart"
                onClick={closeDropdown}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg transition duration-200 ${isActive
                    ? "bg-primary/10 text-black dark:text-white"
                    : "hover:bg-primary/10 dark:hover:bg-white/10 text-primary dark:text-white"
                  }`
                }
              >
                <Database className="w-4 h-4" />
                Dataset Chart
              </NavLink>
              <NavLink
                to="/admin/system-chart"
                onClick={closeDropdown}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg transition duration-200 ${isActive
                    ? "bg-primary/10 text-black dark:text-white"
                    : "hover:bg-primary/10 dark:hover:bg-white/10 text-primary dark:text-white"
                  }`
                }
              >
                <BarChart4 className="w-4 h-4" />
                System Chart
              </NavLink>
            </div>
          )}
        </div>


        {/* User Management Dropdown */}
        <div>
          <div
            className="flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer hover:bg-primary/10 dark:hover:bg-white/10 transition"
            onClick={() => toggleDropdown("user")}
          >
            <span className="flex items-center gap-3 font-medium text-primary dark:text-white">
              <Users className="w-4 h-4" />
              User Management
            </span>
            {activeDropdown === "user" ? (
              <ChevronUp className="w-4 h-4 text-primary dark:text-white" />
            ) : (
              <ChevronDown className="w-4 h-4 text-primary dark:text-white" />
            )}
          </div>

          {activeDropdown === "user" && (
            <div className="ml-6 mt-1 space-y-1">
              <NavLink
                to="/admin/adduser"
                onClick={closeDropdown}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg transition duration-200 ${isActive
                    ? "bg-primary/10 text-black dark:text-white"
                    : "hover:bg-primary/10 dark:hover:bg-white/10 text-primary dark:text-white"
                  }`
                }
              >
                <UserPlus className="w-4 h-4" />
                Add User
              </NavLink>
              <NavLink
                to="/admin/viewUsers"
                onClick={closeDropdown}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg transition duration-200 ${isActive
                    ? "bg-primary/10 text-black dark:text-white"
                    : "hover:bg-primary/10 dark:hover:bg-white/10 text-primary dark:text-white"
                  }`
                }
              >
                <UserCheck className="w-4 h-4" />
                View Users
              </NavLink>
            </div>
          )}
        </div>

        {/* Static Links */}
        {links.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={closeDropdown}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition duration-200 ${isActive
                ? "bg-primary/10 text-black dark:text-white"
                : "hover:bg-primary/10 dark:hover:bg-white/10 text-primary dark:text-white"
              }`
            }
          >
            <Icon className="w-4 h-4" />
            {name}
          </NavLink>
        ))}

      </nav>
    </aside>
  );
};

export default Sidebar;
