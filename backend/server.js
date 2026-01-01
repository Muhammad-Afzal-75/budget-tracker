import express from "express";
import cors from "cors";
import { v4 as uuidv4 } from "uuid";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); 
app.use(express.json()); 

// In-memory storage for transactions (resets on server restart)
let transactions = [];

// --- API Endpoints ---

/**
 * @route GET /api/transactions
 * @description Get all transactions
 * @access Public
 */
app.get("/api/transactions", (req, res) => {
  res.json(transactions);
});

/**
 * @route POST /api/transactions
 * @description Add a new transaction with validation
 * @access Public
 */
app.post("/api/transactions", (req, res) => {
  const { title, amount, category, type } = req.body;

  // --- Validation Checks ---
  
  // 1️⃣ Required fields check
  if (!title || !amount || !type) {
    // Bad request status (400) aur clear error message
    return res.status(400).json({ message: "Title, amount, and type are required fields." });
  }

  // 2️⃣ Amount must be a positive number
  const parsedAmount = parseFloat(amount);
  // Check if amount is NaN OR if it's not a number OR if it's less than or equal to 0
  if (isNaN(parsedAmount) || parsedAmount <= 0) { 
    return res.status(400).json({ message: "Amount must be a positive number." });
  }

  // 3️⃣ Type must be 'income' or 'expense'
  if (type !== "income" && type !== "expense") {
    return res.status(400).json({ message: "Type must be either 'income' or 'expense'." });
  }

  // 4️⃣ Title validation: 2-50 characters, letters, numbers, and spaces only
  // Ye random/galat data ko save hone se rokega
  const titleRegex = /^[a-zA-Z0-9 ]{2,50}$/;
  if (!titleRegex.test(title.trim())) { // title.trim() lagana zaroori hai
    return res.status(400).json({
      message: "Title must be 2-50 characters long and contain only letters, numbers, and spaces.",
    });
  }

  // 5️⃣ Optional: Category validation (if provided, limit length to 30 characters)
  const trimmedCategory = category ? String(category).trim() : "";
  if (trimmedCategory.length > 30) {
    return res.status(400).json({ message: "Category too long (maximum 30 characters)." });
  }

  // Agar sab theek hai toh transaction object banao
  const transaction = {
    id: uuidv4(), // Generate a unique ID (Delete ke liye zaroori)
    title: title.trim(), 
    amount: parsedAmount, // Use the validated, parsed number
    category: trimmedCategory,
    type,
    date: new Date().toISOString(), 
  };

  // Add the new transaction
  transactions.push(transaction);

  // Respond with 201 Created status
  res.status(201).json(transaction);
});

/**
 * @route DELETE /api/transactions/:id
 * @description Delete a transaction by ID (Fix for delete)
 * @access Public
 */
app.delete("/api/transactions/:id", (req, res) => {
  const { id } = req.params;

  const initialLength = transactions.length;
  // Filter out the transaction with the given ID
  transactions = transactions.filter((t) => t.id !== id);

  // Check if a transaction was actually removed
  if (transactions.length === initialLength) {
    // 404 Not Found agar ID match nahi hua
    return res.status(404).json({ message: "Transaction not found." });
  }

  // Respond with a success message (200 OK by default)
  res.json({ message: "Transaction deleted successfully." });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});