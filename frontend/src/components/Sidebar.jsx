import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Menu,
  ReceiptText,
  Users,
  LogOut,
} from "lucide-react";

const Sidebar = () => {
  const menu = [
    { path: "/cashier", icon: <ShoppingCart size={18} />, label: "Cashier" },
    { path: "/", icon: <LayoutDashboard size={18} />, label: "Dashboard" },
    { path: "/inventory", icon: <Package size={18} />, label: "Inventory" },
    { path: "/menu", icon: <Menu size={18} />, label: "Menu" },
    {
      path: "/transactions",
      icon: <ReceiptText size={18} />,
      label: "Transactions",
    },
    { path: "/staff", icon: <Users size={18} />, label: "Staff" },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col fixed h-full z-10">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-[#2D4A3E] p-2 rounded-lg text-white">
          <ShoppingCart size={20} />
        </div>
        <div>
          <h1 className="text-sm font-bold text-slate-900">Grainsmart</h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-tighter">
            Coffee POS
          </p>
        </div>
      </div>
      <nav className="flex-1 px-4 space-y-1 mt-4">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${isActive ? "bg-[#2D4A3E] text-white shadow-md" : "text-slate-600 hover:bg-slate-50"}`
            }
          >
            {item.icon} {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};
export default Sidebar;
