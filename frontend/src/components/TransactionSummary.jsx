import React from "react";

export default function TransactionSummary({ transactions }) {
  
  // Calculations are perfect: filtering and reducing to get totals
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expenses;

  // ✅ Improvement: toFixed(2) use kiya gaya hai
  const formattedIncome = income.toFixed(2);
  const formattedExpenses = expenses.toFixed(2);
  const formattedBalance = balance.toFixed(2);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Income Card */}
      <div className="bg-green-100 p-4 rounded-xl shadow-md text-center">
        <p className="text-gray-600 font-medium">Income</p>
        {/* formattedIncome use kiya */}
        <p className="text-green-600 text-2xl font-bold">${formattedIncome}</p>
      </div>
      
      {/* Expenses Card */}
      <div className="bg-red-100 p-4 rounded-xl shadow-md text-center">
        <p className="text-gray-600 font-medium">Expenses</p>
        {/* formattedExpenses use kiya */}
        <p className="text-red-600 text-2xl font-bold">${formattedExpenses}</p>
      </div>
      
      {/* Balance Card */}
      <div className="bg-blue-100 p-4 rounded-xl shadow-md text-center">
        <p className="text-gray-600 font-medium">Balance</p>
        {/* formattedBalance use kiya */}
        <p className="text-blue-600 text-2xl font-bold">${formattedBalance}</p>
      </div>
    </div>
  );
}