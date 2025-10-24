"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useState } from "react";
import { BookOpen, Gamepad2 } from "lucide-react";

const navItems = [
  { name: "Trang chủ", path: "/" },
  { name: "I. Kháng chiến chống Pháp (1951-1954)", path: "/khang-chien-phap" },
  { name: "II. Ý nghĩa lịch sử (1945-1954)", path: "/y-nghia-lich-su" },
  { name: "III. Cách mạng hai miền (1954-1965)", path: "/cach-mang-hai-mien" },
  { name: "Minigame", path: "/minigame", icon: Gamepad2 },
];

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-red-800 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <BookOpen className="w-6 h-6" />
            <span>VNR202_SE1719</span>
          </Link>
          
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className="relative px-4 py-2 text-sm font-medium transition-colors hover:text-yellow-300"
                >
                  <span className="flex items-center gap-1">
                    {Icon && <Icon className="w-4 h-4" />}
                    {item.name}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-400"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>
          
          <button
            className="lg:hidden p-2"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
    {/* Mobile menu */}
    <div className={`lg:hidden bg-red-800 text-white ${open ? 'block' : 'hidden'}`}>
      <div className="container mx-auto px-4 py-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => setOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium hover:bg-red-700 transition-colors`}
            >
              <span className="flex items-center gap-2">
                {Icon && <Icon className="w-4 h-4" />}
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
    </nav>
  );
}
