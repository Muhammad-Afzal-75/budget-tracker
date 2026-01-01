import axios from "axios";

const API_URL = "http://localhost:5000/api/transactions";

export const getTransactions = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (error) {
    console.error("Error fetching transactions:", error);
    throw error;
  }
};

export const addTransaction = async (transaction) => {
  try {
    const res = await axios.post(API_URL, transaction);
    return res.data;
  } catch (error) {
    console.error("Error adding transaction:", error.response?.data || error.message);
    throw error;
  }
};

export const deleteTransaction = async (id) => {
  try {
    await axios.delete(`${API_URL}/${id}`); 
  } catch (error) {
    console.error(`Error deleting transaction with ID ${id}:`, error.response?.data || error.message);
    throw error;
  }
};