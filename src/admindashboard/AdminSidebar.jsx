import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  MessageCircle,
  Mail,
  Megaphone,
  BarChart3,
  Leaf,
  Layers,
  Sparkles,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const sections = [
  {
    title: "MAIN",
    items: [
      { label: "", icon: LayoutDashboard, key: "dashboard" },
      { label: "products", icon: Package, key: "products" },
      { label: "Orders", icon: ShoppingCart, key: "orders" },
      { label: "Customers", icon: Users, key: "customers" },
      { label: "Messages", icon: MessageCircle, key: "messages", badge: 33 },
    ],
  },
  {
    title: "TOOLS",
    items: [
      { label: "Email", icon: Mail, key: "email" },
      { label: "Campaigns", icon: Megaphone, key: "campaigns" },
      { label: "Analytics", icon: BarChart3, key: "analytics" },
      { label: "Ingredients", icon: Leaf, key: "ingredients" },
      { label: "Categories", icon: Layers, key: "categories" },
    ],
  },
  {
    title: "WORKSPACE",
    items: [{ label: "Product Plan", icon: Sparkles, key: "plan", badge: 4 }],
  },
];

export default function AdminSidebar() {
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(
    window.innerWidth < 768
  );

  return (
    <aside
      className={`
        h-screen bg-white border-r border-[#f2e6f0]
        transition-all duration-300 ease-in-out
        ${collapsed ? "w-20" : "w-72"}
        flex flex-col relative
      `}
    >
      {/* Collapse Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="
          absolute -right-3 top-6 z-20
          bg-white border border-[#f2e6f0]
          rounded-full p-1.5 shadow
          hover:bg-[#fff5fb] transition
        "
      >
        {collapsed ? (
          <ChevronRight className="w-4 h-4 text-[#8b2cff]" />
        ) : (
          <ChevronLeft className="w-4 h-4 text-[#8b2cff]" />
        )}
      </button>

      {/* Logo */}
      <div className="px-4 md:px-6 py-5 border-b border-[#f2e6f0]">
        <h1 className="text-xl md:text-2xl font-bold tracking-wide flex items-center justify-center md:justify-start gap-1">
          <span className="text-[#ff3ea5]">YOU</span>
          {!collapsed && (
            <span className="text-[#8b2cff]">VANA</span>
          )}
        </h1>
        {!collapsed && (
          <p className="text-xs text-[#6b7280]">
            Professional Admin
          </p>
        )}
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto px-2 md:px-4 py-6 space-y-6">
        {sections.map((section) => (
          <div key={section.title}>
            {!collapsed && (
              <p className="text-xs font-semibold tracking-widest text-[#6b7280] mb-3">
                {section.title}
              </p>
            )}

            <ul className="space-y-1">
              {section.items.map((item) => {
                const isActive = active === item.key;

                return (
                  <li key={item.key}>
                    <NavLink to={`/admin/${item.label}`}>
                    <button
                      onClick={() => setActive(item.key)}
                      className={`
                        group flex items-center gap-3 w-full
                        rounded-xl px-3 md:px-4 py-2.5 text-sm font-medium
                        transition
                        ${
                          isActive
                          ? "bg-[#fff5fb] text-[#8b2cff]"
                          : "text-[#6b7280] hover:bg-[#fff5fb] hover:text-[#8b2cff]"
                        }
                        justify-center ${collapsed ? "" : "md:justify-start"}
                        `}
                        >
                      <item.icon
                        className={`
                          w-5 h-5
                          ${
                            isActive
                            ? "text-[#ff3ea5]"
                              : "text-[#9ca3af] group-hover:text-[#ff3ea5]"
                            }
                            `}
                      />

                      {!collapsed && (
                        <span className="flex-1 text-left">
                          {item.label}
                        </span>
                      )}

                      {!collapsed && item.badge && (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#ff3ea5] text-white">
                          {item.badge}
                        </span>
                      )}
                    </button>
                      </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-2 md:px-4 py-4 border-t border-[#f2e6f0] space-y-1">
        <SidebarFooterItem
          icon={Settings}
          label="Settings"
          collapsed={collapsed}
        />
        <SidebarFooterItem
          icon={HelpCircle}
          label="Help Center"
          collapsed={collapsed}
        />
      </div>
    </aside>
  );
}

function SidebarFooterItem({ icon: Icon, label, collapsed }) {
  return (
    <button
      className="
        flex items-center gap-3 w-full
        px-3 md:px-4 py-2.5 rounded-xl text-sm
        text-[#6b7280] hover:bg-[#fff5fb]
        justify-center md:justify-start
      "
    >
      <Icon className="w-5 h-5 text-[#9ca3af]" />
      {!collapsed && <span>{label}</span>}
    </button>
  );
}
