import { useState } from "react";
import { addTransaction } from "../api/transactions";

export default function TransactionForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("income"); 

  const handleSubmit = async (e) => {
    e.preventDefault(); 

    const trimmedTitle = title.trim();
    const parsedAmount = parseFloat(amount);
    
    if (!trimmedTitle || isNaN(parsedAmount) || parsedAmount <= 0) {
      alert("Please enter a valid title (not just spaces) and a positive amount.");
      return;
    }
    
    const titleRegex = /^[a-zA-Z0-9 ]{2,50}$/;
    if (!titleRegex.test(trimmedTitle)) {
        alert("Title must be 2-50 characters long and contain only letters, numbers, and spaces.");
        return;
    }
    
    const newTransaction = {
      title: trimmedTitle,
      amount: parsedAmount,
      category: category.trim(), 
      type, 
    };

    try {
      const savedTransaction = await addTransaction(newTransaction);
      
      onAdd(savedTransaction);

      setTitle("");
      setAmount("");
      setCategory("");
      setType("income"); 
      
    } catch (error) {
      console.error("Failed to add transaction:", error);
      const errorMessage = error.response?.data?.message || "Error adding transaction. Please try again.";
      alert(errorMessage);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
    >
      <h2 className="text-2xl font-bold mb-4 text-gray-700">Add Transaction</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-3 mb-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        required 
        minLength="2"
        maxLength="50"
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="border p-3 mb-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        required 
        min="0.01"
        step="0.01" 
      />
      <input
        type="text"
        placeholder="Category (Optional)" 
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border p-3 mb-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        maxLength="30"
      />

      <div className="mb-4 flex items-center gap-4">
        <label className="flex items-center gap-1 cursor-pointer text-gray-700">
          <input
            type="radio"
            value="income"
            checked={type === "income"}
            onChange={(e) => setType(e.target.value)}
            className="accent-green-500 transform scale-110" 
            name="transactionType" 
          />
          Income
        </label>
        <label className="flex items-center gap-1 cursor-pointer text-gray-700">
          <input
            type="radio"
            value="expense"
            checked={type === "expense"}
            onChange={(e) => setType(e.target.value)}
            className="accent-red-500 transform scale-110" 
            name="transactionType" 
          />
          Expense
        </label>
      </div>

      <button
        type="submit"
        className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold w-full hover:bg-blue-600 transition-colors duration-300 active:bg-blue-700"
      >
        Add Transaction
      </button>
    </form>
  );
}