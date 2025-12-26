"use client";

import { createClient } from "@/app/actions/clients";
import { useState } from "react";

export default function ClientForm() {
  const [open, setOpen] = useState(false);

  if (!open)
    return (
      <button
        onClick={() => setOpen(true)}
        className="mb-4 bg-indigo-600 text-white px-6 py-3 rounded-full shadow hover:bg-indigo-700 transition"
      >
        + Add Client
      </button>
    );

  return (
    <form
      action={createClient}
      className="mb-6 bg-white shadow-xl p-6 rounded-2xl space-y-4"
    >
      <input
        name="name"
        placeholder="Client name"
        required
        className="w-full px-4 py-3 border border-gray-300 text-gray-400 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
      />
      <input
        name="email"
        placeholder="Email"
        className="w-full px-4 py-3 border border-gray-300 text-gray-400 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
      />
      <input
        name="company"
        placeholder="Company"
        className="w-full px-4 py-3 border border-gray-300 text-gray-400 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
      />
      <input
        name="phone"
        placeholder="Phone"
        className="w-full px-4 py-3 border border-gray-300 text-gray-400 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
      />

      <div className="flex gap-3">
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-full shadow hover:bg-indigo-700 transition">
          Save
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="border border-indigo-400  px-6 py-3 rounded-full shadow text-gray-400 hover:bg-gray-100 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
