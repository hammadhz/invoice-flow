"use client";

import Link from "next/link";

export default function Sidebar() {
  const links = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/dashboard/clients", label: "Clients" },
    { href: "/dashboard/invoices", label: "Invoices" },
  ];

  return (
    <aside className="w-64 bg-gradient-to-b from-indigo-600 to-purple-600 text-white p-6 flex flex-col">
      <h2 className="text-2xl font-bold mb-8">InvoiceFlow</h2>
      <nav className="flex flex-col gap-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="px-4 py-2 rounded hover:bg-white/20 transition"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
