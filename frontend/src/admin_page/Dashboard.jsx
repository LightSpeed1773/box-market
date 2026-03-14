import React, { useEffect, useState } from "react";

function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch users from API
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:8000/users/all_users/", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access")}`,
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Stats
  const totalUsers = users.length;
  const totalAdmins = users.filter((u) => u.role === "admin").length;
  const totalSellers = users.filter((u) => u.role === "seller").length;
  const totalCustomers = users.filter((u) => u.role === "customer").length;

  // Static placeholder data for charts and activity
  const recentActivities = [
    {
      id: 1,
      action: "New user registered",
      time: "2 minutes ago",
      type: "user",
    },
    {
      id: 2,
      action: "Product approved: iPhone 13",
      time: "15 minutes ago",
      type: "product",
    },
    {
      id: 3,
      action: "New seller application",
      time: "1 hour ago",
      type: "seller",
    },
    {
      id: 4,
      action: "Payment processed: $1,299",
      time: "3 hours ago",
      type: "payment",
    },
    {
      id: 5,
      action: "Product reported: Suspicious listing",
      time: "5 hours ago",
      type: "alert",
    },
  ];

  const pendingTasks = [
    { id: 1, task: "Product approvals", count: 12, color: "yellow" },
    { id: 2, task: "Seller verifications", count: 5, color: "orange" },
    { id: 3, task: "Support tickets", count: 3, color: "red" },
    { id: 4, task: "Reported content", count: 2, color: "purple" },
  ];

  const systemStats = [
    { label: "Server Uptime", value: "99.9%", icon: "🟢" },
    { label: "API Response", value: "124ms", icon: "⚡" },
    { label: "Active Sessions", value: "1,234", icon: "👥" },
    { label: "Storage Used", value: "45.2 GB / 100 GB", icon: "💾" },
  ];

  // Loading skeletons
  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-gray-100">
        <header className="bg-blue-600 text-white p-4 shadow-md">
          <div className="h-8 w-48 bg-blue-400 rounded animate-pulse"></div>
        </header>
        <main className="flex-1 p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white p-6 rounded shadow">
                <div className="h-4 w-24 bg-gray-200 rounded animate-pulse mb-2"></div>
                <div className="h-8 w-16 bg-gray-300 rounded animate-pulse"></div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white p-6 rounded shadow">
              <div className="h-6 w-32 bg-gray-200 rounded animate-pulse mb-4"></div>
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="h-12 bg-gray-100 rounded animate-pulse"
                  ></div>
                ))}
              </div>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <div className="h-6 w-40 bg-gray-200 rounded animate-pulse mb-4"></div>
              <div className="space-y-4">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="h-16 bg-gray-100 rounded animate-pulse"
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 p-4">
        <h1 className="text-2xl font-semibold text-gray-800">
          Admin Dashboard
        </h1>
      </header>

      <main className="flex-1 p-6 space-y-6">
        {/* Stats Panels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded shadow hover:shadow-lg transition-shadow">
            <p className="text-gray-500 text-sm">Total Users</p>
            <p className="text-3xl font-bold text-blue-600">{totalUsers}</p>
            <p className="text-xs text-gray-400 mt-2">+12% from last month</p>
          </div>
          <div className="bg-white p-6 rounded shadow hover:shadow-lg transition-shadow">
            <p className="text-gray-500 text-sm">Admins</p>
            <p className="text-3xl font-bold text-purple-600">{totalAdmins}</p>
            <p className="text-xs text-gray-400 mt-2">System administrators</p>
          </div>
          <div className="bg-white p-6 rounded shadow hover:shadow-lg transition-shadow">
            <p className="text-gray-500 text-sm">Sellers</p>
            <p className="text-3xl font-bold text-green-600">{totalSellers}</p>
            <p className="text-xs text-gray-400 mt-2">
              {Math.round((totalSellers / totalUsers) * 100)}% of users
            </p>
          </div>
          <div className="bg-white p-6 rounded shadow hover:shadow-lg transition-shadow">
            <p className="text-gray-500 text-sm">Customers</p>
            <p className="text-3xl font-bold text-orange-600">
              {totalCustomers}
            </p>
            <p className="text-xs text-gray-400 mt-2">
              {Math.round((totalCustomers / totalUsers) * 100)}% of users
            </p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity - Takes 2 columns on large screens */}
          <div className="lg:col-span-2 bg-white p-6 rounded shadow">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-700">
                Recent Activity
              </h2>
              <span className="text-xs text-gray-400">Live feed</span>
            </div>
            <div className="space-y-3">
              {recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        activity.type === "user"
                          ? "bg-green-500"
                          : activity.type === "product"
                            ? "bg-blue-500"
                            : activity.type === "seller"
                              ? "bg-purple-500"
                              : activity.type === "payment"
                                ? "bg-yellow-500"
                                : "bg-red-500"
                      }`}
                    ></div>
                    <span className="text-sm text-gray-700">
                      {activity.action}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400">{activity.time}</span>
                </div>
              ))}
            </div>
            <button className="mt-4 text-sm text-blue-600 hover:text-blue-800 font-medium">
              View all activity →
            </button>
          </div>

          {/* Pending Tasks */}
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">
              Pending Tasks
            </h2>
            <div className="space-y-4">
              {pendingTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-gray-600">{task.task}</span>
                  <div className="flex items-center space-x-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-bold bg-${task.color}-100 text-${task.color}-800`}
                    >
                      {task.count} pending
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Action Buttons */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <button className="text-xs bg-blue-50 text-blue-600 p-2 rounded hover:bg-blue-100 transition-colors">
                  Approve Products
                </button>
                <button className="text-xs bg-green-50 text-green-600 p-2 rounded hover:bg-green-100 transition-colors">
                  Verify Sellers
                </button>
                <button className="text-xs bg-purple-50 text-purple-600 p-2 rounded hover:bg-purple-100 transition-colors">
                  View Reports
                </button>
                <button className="text-xs bg-orange-50 text-orange-600 p-2 rounded hover:bg-orange-100 transition-colors">
                  Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
