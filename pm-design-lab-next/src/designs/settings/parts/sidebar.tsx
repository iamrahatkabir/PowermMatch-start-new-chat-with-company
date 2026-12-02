"use client";

import { useState, type ComponentType } from "react";
import { ChevronDown, Database, PhoneCall, PhoneForwarded, Settings, User } from "lucide-react";

type NavItem = {
  label: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  view?: string;
};

const adminNav: NavItem[] = [
  { label: "Numbers & hours", icon: PhoneForwarded, view: "numbers-hours" },
  { label: "Queues & wrap-up", icon: PhoneCall, view: "queues-wrap-up" },
  { label: "User management", icon: User, view: "user-management" },
  { label: "Compliance & data", icon: Database, view: "compliance-data" },
];

const itemBase =
  "flex h-11 w-full items-center gap-3 whitespace-nowrap rounded-lg px-3 text-[14.5px] text-gray-900 transition-colors";

// Only the Admin settings group (the app's global nav was removed).
// view: the open settings page · onNav(view): an Admin settings item was clicked.
// (In the original app these were routes; in the lab they switch views inside the Settings design.)
export function Sidebar({ view, onNav }: { view: string; onNav?: (view: string) => void }) {
  const [adminOpen, setAdminOpen] = useState(true);

  return (
    <nav className="flex-1 overflow-y-auto px-3 py-4">
      <ul className="space-y-0.5">
        <li>
          <button
            type="button"
            onClick={() => setAdminOpen((open) => !open)}
            aria-expanded={adminOpen}
            className={`${itemBase} hover:bg-gray-50`}
          >
            <Settings className="size-[18px] shrink-0" strokeWidth={1.6} />
            <span>Admin settings</span>
            <ChevronDown
              className={`size-4 transition-transform ${adminOpen ? "rotate-180" : ""}`}
              strokeWidth={1.8}
            />
          </button>

          {adminOpen && (
            <ul className="mt-1 ml-[21px] space-y-0.5 border-l border-gray-200 pl-2">
              {adminNav.map((item) => {
                const active = item.view !== undefined && item.view === view;
                const content = (
                  <>
                    <item.icon className="size-[18px] shrink-0" strokeWidth={1.6} />
                    <span>{item.label}</span>
                  </>
                );
                return (
                  <li key={item.label}>
                    {item.view ? (
                      <button
                        type="button"
                        onClick={() => onNav?.(item.view!)}
                        className={`${itemBase} ${active ? "bg-[#f2f4f7]" : "hover:bg-gray-50"}`}
                      >
                        {content}
                      </button>
                    ) : (
                      <div className={`${itemBase} cursor-default`}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </li>
      </ul>
    </nav>
  );
}
