import { useEffect, useState } from "react";

export default function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/api/cost")
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data)
    return (
      <div className="flex items-center justify-center h-screen text-white text-xl">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white p-10">
      <h1 className="text-4xl font-bold mb-10">🚀 ZENO AI Dashboard</h1>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="bg-gray-900 p-6 rounded-2xl shadow-xl">
          <p className="text-gray-400">Total Cost</p>
          <h2 className="text-2xl font-bold">${data.totalCost}</h2>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl shadow-xl">
          <p className="text-gray-400">Services</p>
          <h2 className="text-2xl font-bold">{data.services.length}</h2>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl shadow-xl">
          <p className="text-gray-400">Waste %</p>
          <h2 className="text-2xl font-bold text-red-400">
            {data.totalWastePercent}%
          </h2>
        </div>
      </div>

      {/* Services */}
      <div className="grid grid-cols-2 gap-6">
        {data.services.map((s, i) => (
          <div key={i} className="bg-gray-900 p-6 rounded-2xl shadow-xl">
            <h3 className="text-xl font-semibold mb-2">{s.name}</h3>
            <p>💸 Cost: ${s.cost}</p>
            <p>⚠️ Waste: {s.waste}%</p>
            <p className="text-sm text-green-400 mt-2">
              {s.recommendation}
            </p>

            <div className="w-full bg-gray-700 h-2 mt-3 rounded">
              <div
                className="bg-red-500 h-2 rounded"
                style={{ width: `${s.waste}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}