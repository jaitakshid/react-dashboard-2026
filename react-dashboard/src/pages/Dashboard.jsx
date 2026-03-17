import React from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar,
  PieChart, Pie, Cell,
  AreaChart, Area,
  ResponsiveContainer, Legend
} from "recharts";

// Data
const salesData = [
  { name: "Jan", sales: 400, profit: 240 },
  { name: "Feb", sales: 300, profit: 139 },
  { name: "Mar", sales: 500, profit: 380 },
  { name: "Apr", sales: 200, profit: 180 },
];

const userData = [
  { name: "Jan", users: 200 },
  { name: "Feb", users: 400 },
  { name: "Mar", users: 300 },
  { name: "Apr", users: 600 },
];

const pieData = [
  { name: "Electronics", value: 400 },
  { name: "Clothes", value: 300 },
  { name: "Groceries", value: 300 },
];

const COLORS = ["#6366f1", "#22c55e", "#f59e0b"];

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { title: "Revenue", value: "₹50,000", change: "+12%" },
          { title: "Users", value: "1,200", change: "+8%" },
          { title: "Orders", value: "320", change: "-3%" },
          { title: "Profit", value: "₹12,000", change: "+5%" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow flex flex-col gap-2"
          >
            <h2 className="text-gray-500 dark:text-gray-300 text-sm">
              {item.title}
            </h2>
            <p className="text-2xl font-bold">{item.value}</p>
            <span
              className={`text-sm ${
                item.change.includes("+")
                  ? "text-green-500"
                  : "text-red-500"
              }`}
            >
              {item.change}
            </span>
          </div>
        ))}
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Area Chart (Modern) */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <h2 className="mb-4 font-semibold">Revenue Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="sales"
                stroke="#6366f1"
                fillOpacity={1}
                fill="url(#colorSales)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Multi Line Chart */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <h2 className="mb-4 font-semibold">Sales vs Profit</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#6366f1" />
              <Line type="monotone" dataKey="profit" stroke="#22c55e" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <h2 className="mb-4 font-semibold">User Growth</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={userData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="users" fill="#22c55e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <h2 className="mb-4 font-semibold">Category Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={100} label>
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}