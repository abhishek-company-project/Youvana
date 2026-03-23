import { useState, useRef, useEffect } from "react";
import {
  Bell,
  MoreVertical,
  User,
  LogOut,
} from "lucide-react";

export default function DashboardHeader() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu on outside click
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Mock user data (replace with auth data)
  const user = {
    name: "Aarav Sharma",
    email: "aarav@yuvana.in",
    avatar: "https://i.pravatar.cc/150?img=12",
  };

  return (
    <header className="w-full h-16 bg-white border-b border-[#f2e6f0] px-4 md:px-6 flex items-center justify-between">
      {/* Left - Title */}
      <h2 className="text-lg font-semibold text-[#8b2cff]">
        Dashboard
      </h2>

      {/* Right Section */}
      <div className="flex items-center gap-4 relative">
        {/* Notification */}
        <button className="relative p-2 rounded-full hover:bg-[#fff5fb] transition">
          <Bell className="w-5 h-5 text-[#6b7280]" />
          <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] font-semibold text-white bg-[#ff3ea5] rounded-full flex items-center justify-center">
            5
          </span>
        </button>

        {/* User Info */}
        <div className="hidden md:flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-medium text-[#111827]">
              {user.name}
            </p>
            <p className="text-xs text-[#6b7280]">
              {user.email}
            </p>
          </div>
          <img
            src={user.avatar}
            alt="profile"
            className="w-9 h-9 rounded-full border border-[#f2e6f0] object-cover"
          />
        </div>

        {/* More Menu */}
        <div ref={menuRef} className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-full hover:bg-[#fff5fb] transition"
          >
            <MoreVertical className="w-5 h-5 text-[#6b7280]" />
          </button>

          {/* Dropdown */}
          {open && (
            <div className="absolute right-0 mt-2 w-52 bg-white border border-[#f2e6f0] rounded-xl shadow-lg z-50">
              <div className="px-4 py-3 border-b border-[#f2e6f0]">
                <p className="text-sm font-medium text-[#111827]">
                  {user.name}
                </p>
                <p className="text-xs text-[#6b7280]">
                  {user.email}
                </p>
              </div>

              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[#374151] hover:bg-[#fff5fb]">
                <User className="w-4 h-4 text-[#8b2cff]" />
                Profile
              </button>

              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50">
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
