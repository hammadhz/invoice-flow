"use client";

import { useState } from "react";
import { createInvoice } from "@/app/actions/invoice";

export default function InvoiceForm({ clients }) {
  const [items, setItems] = useState([{ title: "", quantity: 1, price: 0 }]);

  const addItem = () =>
    setItems([...items, { title: "", quantity: 1, price: 0 }]);

  return (
    <form
      action={(formData) => {
        formData.set("items", JSON.stringify(items));
        createInvoice(formData);
      }}
      className="bg-white shadow-xl p-6 rounded-2xl space-y-4 mb-6"
    >
      <select
        name="clientId"
        required
        className="w-full px-4 py-3 border border-gray-300 text-gray-400 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
      >
        <option value="">Select client</option>
        {clients.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      {items.map((item, i) => (
        <div key={i} className="flex gap-2">
          <input
            placeholder="Item"
            className="flex-1 px-4 py-3 text-gray-400 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            onChange={(e) => {
              const copy = [...items];
              copy[i].title = e.target.value;
              setItems(copy);
            }}
          />
          <input
            type="number"
            placeholder="Qty"
            className="w-20 px-4 py-3 text-gray-400 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            onChange={(e) => {
              const copy = [...items];
              copy[i].quantity = +e.target.value;
              setItems(copy);
            }}
          />
          <input
            type="number"
            placeholder="Price"
            className="w-24 px-4 py-3 text-gray-400 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            onChange={(e) => {
              const copy = [...items];
              copy[i].price = +e.target.value;
              setItems(copy);
            }}
          />
        </div>
      ))}

      <div className="flex gap-3">
        <button
          type="button"
          onClick={addItem}
          className="px-4 py-2 text-gray-400 border rounded-full hover:bg-gray-100 transition"
        >
          + Add Item
        </button>

        <button className="bg-indigo-600 text-white px-6 py-2 rounded-full shadow hover:bg-indigo-700 transition">
          Create Invoice
        </button>
      </div>
    </form>
  );
}
