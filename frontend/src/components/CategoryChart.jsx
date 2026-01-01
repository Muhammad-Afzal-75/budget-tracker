import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function CategoryChart({ transactions }) {
  // Aggregate expenses by category
  const categoryData = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const data = {
    labels: Object.keys(categoryData),
    datasets: [
      {
        label: "Expenses by Category",
        data: Object.values(categoryData),
        backgroundColor: [
          "#34D399", // green
          "#F87171", // red
          "#60A5FA", // blue
          "#FBBF24", // yellow
          "#A78BFA", // purple
        ],
        borderWidth: 1,
      },
    ],
  };

  if (Object.keys(categoryData).length === 0) {
    return <p className="text-gray-500 mt-2">No expenses to show in chart.</p>;
  }

  return (
  <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
  <h2 className="text-2xl font-bold mb-4 text-gray-700">Expenses by Category</h2>
  <Pie data={data} className="max-w-md mx-auto" />
</div>

  );
}
