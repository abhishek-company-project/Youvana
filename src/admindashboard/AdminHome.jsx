import {
  DollarSign,
  Package,
  ShoppingCart,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

/* ================= MOCK DATA ================= */

const stats = [
  { title: "Total Revenue", value: "₹12,45,000", icon: DollarSign },
  { title: "Total Products", value: "128", icon: Package },
  { title: "Total Orders", value: "1,540", icon: ShoppingCart },
];

const orderStats = [
  { title: "Pending", value: 124, icon: Clock, color: "#f59e0b" },
  { title: "Delivered", value: 1320, icon: CheckCircle, color: "#22c55e" },
  { title: "Cancelled", value: 96, icon: XCircle, color: "#ef4444" },
];

const revenueData = [
  { month: "Jan", revenue: 85000 },
  { month: "Feb", revenue: 92000 },
  { month: "Mar", revenue: 110000 },
  { month: "Apr", revenue: 98000 },
  { month: "May", revenue: 125000 },
  { month: "Jun", revenue: 140000 },
];

const customerData = [
  { name: "Online", value: 72 },
  { name: "Offline", value: 28 },
];

const donutColors = ["#ff3ea5", "#8b2cff"];

const topProducts = [
  { name: "Vitamin C Serum", sold: 820, revenue: "₹3,28,000" },
  { name: "Hydrating Face Cream", sold: 710, revenue: "₹2,84,000" },
  { name: "Sunscreen SPF 50", sold: 690, revenue: "₹2,41,000" },
  { name: "Night Repair Oil", sold: 540, revenue: "₹2,16,000" },
  { name: "Gentle Cleanser", sold: 460, revenue: "₹1,84,000" },
];

const recentOrders = [
  {
    id: "#ORD-1024",
    customer: "Neha Kapoor",
    product: "Vitamin C Serum",
    amount: "₹1,299",
    status: "Delivered",
  },
  {
    id: "#ORD-1025",
    customer: "Rohit Mehta",
    product: "Sunscreen SPF 50",
    amount: "₹899",
    status: "Pending",
  },
  {
    id: "#ORD-1026",
    customer: "Anjali Sharma",
    product: "Night Repair Oil",
    amount: "₹1,499",
    status: "Delivered",
  },
  {
    id: "#ORD-1027",
    customer: "Vikram Singh",
    product: "Hydrating Face Cream",
    amount: "₹1,199",
    status: "Cancelled",
  },
  {
    id: "#ORD-1028",
    customer: "Pooja Verma",
    product: "Gentle Cleanser",
    amount: "₹699",
    status: "Delivered",
  },
];

/* ================= COMPONENT ================= */

export default function AdminDashboard() {
  return (
    <div className="p-4 md:p-6 space-y-6 bg-[#fafafa] min-h-screen">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-white border border-[#f2e6f0] rounded-2xl p-5 flex items-center gap-4"
          >
            <div className="p-3 rounded-xl bg-[#fff5fb]">
              <item.icon className="w-6 h-6 text-[#ff3ea5]" />
            </div>
            <div>
              <p className="text-sm text-[#6b7280]">{item.title}</p>
              <p className="text-2xl font-bold">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Order Status */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {orderStats.map((item) => (
          <div
            key={item.title}
            className="bg-white border border-[#f2e6f0] rounded-2xl p-5 flex items-center gap-4"
          >
            <item.icon className="w-6 h-6" style={{ color: item.color }} />
            <div>
              <p className="text-sm text-[#6b7280]">{item.title} Orders</p>
              <p className="text-xl font-semibold">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Revenue */}
        <div className="lg:col-span-2 bg-white border border-[#f2e6f0] rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-[#8b2cff]" />
            <h3 className="text-lg font-semibold">Monthly Revenue</h3>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#ff3ea5"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut Chart */}
        <div className="bg-white border border-[#f2e6f0] rounded-2xl p-6 flex flex-col items-center justify-center">
          <h3 className="text-lg font-semibold mb-4">
            Customers (Online / Offline)
          </h3>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={customerData}
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {customerData.map((_, index) => (
                    <Cell key={index} fill={donutColors[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex gap-6 mt-4 text-sm">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#ff3ea5]" />
              Online (72%)
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#8b2cff]" />
              Offline (28%)
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white border border-[#f2e6f0] rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-4">
            Top Selling Products
          </h3>

          <table className="w-full text-sm">
            <thead className="text-left text-[#6b7280]">
              <tr>
                <th className="py-2">Product</th>
                <th>Sold</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((p) => (
                <tr key={p.name} className="border-t border-[#f2e6f0]">
                  <td className="py-3 font-medium">{p.name}</td>
                  <td>{p.sold}</td>
                  <td className="text-[#8b2cff] font-semibold">
                    {p.revenue}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recent Orders */}
        <div className="bg-white border border-[#f2e6f0] rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-4">
            Recent Orders
          </h3>

          <table className="w-full text-sm">
            <thead className="text-left text-[#6b7280]">
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Status</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-t border-[#f2e6f0]"
                >
                  <td className="py-3 font-medium">{order.id}</td>
                  <td>{order.customer}</td>
                  <td>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        order.status === "Delivered"
                          ? "bg-green-100 text-green-600"
                          : order.status === "Pending"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="font-semibold">{order.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
