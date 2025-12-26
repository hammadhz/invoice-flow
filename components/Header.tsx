"use client";

import { useState, useEffect } from "react";
import { logout } from "@/app/actions/auth";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/current-user")
      .then((res) => res.json())
      .then((data) => {
        console.log(data, "data");
        setUserName(data.name || data.email);
      });
  }, []);

  return (
    <header className="flex justify-between items-center p-4 bg-white shadow-md">
      <h2 className="text-xl font-bold text-indigo-600">InvoiceFlow</h2>

      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition"
        >
          <span>{userName || "User"}</span>
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-44 bg-white border rounded-lg shadow-lg z-50">
            <button
              onClick={() => logout()}
              className="block w-full text-left px-4 py-2 text-gray-400 hover:bg-gray-100 rounded-t-lg transition"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
