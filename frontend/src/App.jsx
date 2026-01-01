import { useState, useEffect } from "react";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import TransactionSummary from "./components/TransactionSummary";
import CategoryChart from "./components/CategoryChart";
import { getTransactions } from "./api/transactions";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true); // Loading state add kiya

  // ✅ Improvement 1: useEffect mein async function ko call karne ka behtar tareeqa
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true); // Fetching shuru
        const data = await getTransactions();
        setTransactions(data);
      } catch (error) {
        console.error("Failed to fetch transactions:", error);
        // User ko error dikhane ke liye aap yahan ek state set kar sakte hain
      } finally {
        setLoading(false); // Fetching khatam
      }
    };
    fetchData();
  }, []); // Empty array, taaki sirf component mount hone par chale

  // ✅ Correction 1: Transaction ko state ke shuru mein ya aakhir mein add karna
  // Shuru mein (Latest first): [transaction, ...transactions] - (Default)
  // Aakhir mein (Standard order): [...transactions, transaction] - (Preferred for lists)
  const handleAdd = (transaction) => {
    // Naye transaction ko list ke aakhir mein add karein
    setTransactions((prevTransactions) => [...prevTransactions, transaction]);
    // Agar aapko latest transaction sabse pehle dikhana hai toh:
    // setTransactions((prevTransactions) => [transaction, ...prevTransactions]); 
  };

  // Delete function mein koi issue nahi hai, yeh transaction ID filter kar deta hai.
  const handleDelete = (id) => {
    setTransactions((prevTransactions) => prevTransactions.filter((t) => t.id !== id));
  };
  
  // ✅ Improvement 2: Summary aur Chart ke liye calculations ke liye data ko derived state mein calculate karein
  // Lekin agar TransactionSummary component khud calculation karta hai, toh yeh theek hai.
  // Hum yahan loading state ka istemaal karenge.

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-blue-600 mb-8">
        Budget Tracker
      </h1>
      
      {/* Loading Indicator */}
      {loading ? (
        <p className="text-center text-lg text-blue-500">Loading transactions...</p>
      ) : (
        <>
          {/* Top Cards: Form + Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TransactionForm onAdd={handleAdd} />
            {/* TransactionSummary component khud transactions prop use karke balance calculate karega */}
            <TransactionSummary transactions={transactions} /> 
          </div>

          {/* Transactions List */}
          <div className="mt-8">
            <TransactionList transactions={transactions} onDelete={handleDelete} />
          </div>

          {/* Expense Category Chart */}
          <div className="mt-8 md:mt-12">
            <CategoryChart transactions={transactions} />
          </div>
        </>
      )}
    </div>
  );
}

export default App;