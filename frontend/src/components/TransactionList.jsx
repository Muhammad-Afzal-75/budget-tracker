import React from "react";
import { deleteTransaction } from "../api/transactions";

export default function TransactionList({ transactions, onDelete }) {
  const handleDelete = async (id) => {
    // ✅ Improvement: Added Confirmation and Error Handling
    if (!window.confirm("Are you sure you want to delete this transaction? This action cannot be undone.")) {
      return;
    }

    try {
      await deleteTransaction(id);
      onDelete(id);
    } catch (error) {
      console.error("Failed to delete transaction:", error);
      alert("Error deleting transaction. Please try again.");
    }
  };

  if (transactions.length === 0) {
    return <p className="text-gray-500 mt-2">No transactions yet.</p>;
  }

  return (
    <div className="bg-white p-4 rounded shadow-md mt-4 w-full">
      <h2 className="text-xl font-bold mb-4">Transactions</h2>

      {/* 1. Full Table (Default: Desktop/Large Screens) */}
      {/* small screen पर table को छिपा दें (hidden on small screens) */}
      <div className="hidden sm:block w-full overflow-x-auto">
        <table className="min-w-full w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 text-left">Title</th>
              <th className="border p-2 text-left w-1/5">Amount</th>
              <th className="border p-2 text-left w-1/5">Category</th>
              <th className="border p-2 text-left w-[80px]">Type</th>
              <th className="border p-2 text-center w-[100px]">Action</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50 transition-colors duration-200">
                <td className="border p-3 break-words">{t.title}</td>
                <td className={`border p-3 font-semibold ${t.type === "income" ? "text-green-600" : "text-red-600"}`}>
                  ${Number(t.amount).toFixed(2)} {/* ✅ Format amount */}
                </td>
                <td className="border p-3 break-words">{t.category || 'N/A'}</td>
                <td className="border p-3 capitalize">{t.type}</td>
                <td className="border p-3 text-center">
                  <button onClick={() => handleDelete(t.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition text-sm">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      ---

      {/* 2. Card Layout (Default: Mobile/Small Screens) */}
      {/* sm:hidden का मतलब है कि यह small screen से ऊपर (desktop) पर छिप जाएगा */}
      <div className="sm:hidden space-y-3">
        {transactions.map((t) => (
          <div
            key={t.id}
            className="p-3 border rounded-lg shadow-sm bg-white"
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                {/* Title and Amount */}
                <p className="text-lg font-bold truncate">{t.title}</p>
                <p className={`text-xl font-bold ${t.type === "income" ? "text-green-600" : "text-red-600"}`}>
                  ${Number(t.amount).toFixed(2)}
                </p>
              </div>
              <div className="text-right">
                {/* Type and Action Button */}
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${t.type === 'income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {t.type}
                </span>
                <button
                  onClick={() => handleDelete(t.id)}
                  className="mt-2 bg-red-500 text-white px-3 py-1 rounded-full hover:bg-red-600 transition text-xs"
                >
                  Delete
                </button>
              </div>
            </div>
            {/* Category Detail */}
            <p className="text-sm text-gray-500">
              Category: <span className="font-medium text-gray-700">{t.category || 'N/A'}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}