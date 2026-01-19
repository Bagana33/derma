import React from "react"
import type { Metadata } from 'next';
import Link from 'next/link';
import { LayoutDashboard, Calendar, Users, Settings } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Админ | DermaLux Clinic',
  description: 'DermaLux Clinic админ хэсэг',
};

const sidebarLinks = [
  { href: '/admin', label: 'Хянах самбар', icon: LayoutDashboard },
  { href: '/admin/bookings', label: 'Захиалгууд', icon: Calendar },
  { href: '/admin/customers', label: 'Үйлчлүүлэгчид', icon: Users },
  { href: '/admin/settings', label: 'Тохиргоо', icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Sidebar */}
      <aside className="hidden w-64 border-r border-border bg-card lg:block">
        <div className="flex h-full flex-col">
          <div className="border-b border-border p-4">
            <h2 className="font-semibold text-foreground">Админ хэсэг</h2>
            <p className="text-sm text-muted-foreground">DermaLux Clinic</p>
          </div>
          <nav className="flex-1 p-4">
            <ul className="space-y-1">
              {sidebarLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    <link.icon className="h-5 w-5" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="flex-1">
        <div className="border-b border-border bg-card p-4 lg:hidden">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-foreground">Админ хэсэг</h2>
            <nav className="flex gap-2">
              {sidebarLinks.slice(0, 3).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg p-2 text-muted-foreground hover:bg-accent hover:text-foreground"
                >
                  <link.icon className="h-5 w-5" />
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
