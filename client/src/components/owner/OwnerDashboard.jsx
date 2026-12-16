import { useEffect } from "react";
import { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid
} from "recharts";

const OwnerDashboard = () => {
        const [products, setProducts] = useState([]);
        const [allProducts, setAllProducts] = useState([]);
        const [loading, setLoading] = useState(true);

        const navigate = useNavigate();

    useEffect(() => {
      const getRecentProducts = async () => {
        try {
            setLoading(true);
            const response = await api.get("/api/get-recent-product");
            const allProducts = await api.get("/api/get-product");

            setAllProducts(allProducts.data.getProducts)

            setProducts(response.data.recentProducts)

        } catch (error) {
            console.error("Failed to Load Products")
        } finally {
            setLoading(false);
        }
      }
    
        getRecentProducts();
    }, [])

    const [revenue, setRevenue] = useState([]);

    useEffect(() => {
    const getRevenue = async () => {
        try {
            const response = await api.get("/api/analytics/revenue");
            setRevenue(response.data.revenue);
        } catch (error) {
            console.error("Failed to load revenue:", error);
        }
    };

    getRevenue();
}, []);

    
    const statusStyles = {
        "In Stock": "bg-emerald-50 text-emerald-700",
        "Low Stock": "bg-amber-50 text-amber-700",
        "Out of Stock": "bg-red-50 text-red-700"
    };
    
    return (
        <div className="space-y-8">

            {/* Heading */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Overview
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Here's what's happening with your business today.
                    </p>
                </div>

                <button className="bg-[#145C48] text-white px-5 py-3 rounded-xl hover:bg-[#104B3B] transition"
                    onClick={() => {
                        navigate("/owner/products")
                    }}>
                    + Add Product
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                <StatCard
                    title="Total Products"
                    value={allProducts.length}
                    change="+12 this month"
                    icon="📦"
                />

                <StatCard
                    title="Stock Value"
                    value={allProducts.reduce((total, product) => total + product.price * product.quantity, 0)}
                    change="Current inventory"
                    icon="💰"
                />

                <StatCard
                    title="Total Units"
                    value={allProducts.reduce((sum,p) => sum + p.quantity, 0)}
                   change={`Across ${products.length} products`}
                    icon="📊"
                />

                <StatCard
                    title="Low Stock Items"
                    value={allProducts.filter(p => p.status === "Low Stock").length}
                    change="Needs attention"
                    icon="⚠️"
                />

            </div>

            {/* Main dashboard sections */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

{/* Sales Overview */}
<div className="xl:col-span-2 bg-white border border-gray-200 rounded-2xl p-6">

    <div className="mb-6">
        <h3 className="font-semibold text-gray-900">
            Sales Overview
        </h3>

        <p className="text-sm text-gray-500 mt-1">
            Revenue from completed sales over the last 30 days.
        </p>
    </div>

    <div className="h-64">

        {revenue.length === 0 ? (
            <div className="h-full flex items-center justify-center">
                <p className="text-gray-400 text-sm">
                    No revenue data available yet.
                </p>
            </div>
        ) : (
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenue}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="date" />

                    <YAxis />

                    <Tooltip
                        formatter={(value) => [
                            `Rs. ${Number(value).toLocaleString()}`,
                            "Revenue"
                        ]}
                    />

                    <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="#145C48"
                        strokeWidth={3}
                    />
                </LineChart>
            </ResponsiveContainer>
        )}

    </div>

</div>
                {/* Inventory status */}
<div className="bg-white border border-gray-200 rounded-2xl p-6">

    <h3 className="font-semibold text-gray-900">
        Inventory Status
    </h3>

    <p className="text-sm text-gray-500 mt-1 mb-6">
        Products stock summary
    </p>

    <div className="space-y-5">

        <div className="flex justify-between">
            <span className="text-sm text-gray-600">In Stock</span>
            <span className="font-semibold text-green-500">{allProducts.filter(p => p.status === "In Stock").length}</span>
        </div>

        <div className="flex justify-between">
            <span className="text-sm text-gray-600">Low Stock</span>
            <span className="font-semibold text-orange-500">{allProducts.filter(p => p.status === "Low Stock").length}</span>
        </div>

        <div className="flex justify-between">
            <span className="text-sm text-gray-600">Out of Stock</span>
            <span className="font-semibold text-red-500">{allProducts.filter(p => p.status === "Out of Stock").length}</span>
        </div>

    </div>

</div>
            </div>

            {/* Recent activity */}
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">

                <div className="p-6 flex items-center justify-between">
                    <div>
                        <h3 className="font-semibold text-gray-900">
                            Recent Products
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                            Recently added products
                        </p>
                    </div>

                    <button className="text-sm font-medium text-[#145C48] hover:underline"
                    onClick={() => {
                        navigate("/owner/products")
                    }}
                    >
                        View all
                    </button>
                </div>

                <div className="overflow-x-auto">

                    <table className="w-full text-sm">

                        {/* Table Header */}
                        <thead className="bg-gray-50">
                            <tr className="text-left text-gray-500">
                                <th className="px-5 py-4 font-medium">
                                    Product
                                </th>

                                <th className="px-5 py-4 font-medium">
                                    Category
                                </th>

                                <th className="px-5 py-4 font-medium">
                                    Price
                                </th>

                                <th className="px-5 py-4 font-medium">
                                    Quantity
                                </th>

                                <th className="px-5 py-4 font-medium">
                                    Status
                                </th>
                            </tr>
                        </thead>

                        {/* Empty State */}
                        <tbody>
                                        {products.map((product) => (
                            <tr className="divide-y divide-gray-100 hover:bg-gray-50 transition">


                                                        <td className="px-6 py-4">
                                                        <span className="font-medium text-gray-900">
                                                            {product.productName}
                                                        </span>
                                                        </td>
                                                            <td className="px-6 py-4 text-gray-500 text-sm">
                                                                {product.category}
                                                            </td>
                                                            <td className="px-6 py-4 text-gray-700 text-sm">
                                                                {product.price}
                                                            </td>
                                                            <td className="px-6 py-4 text-gray-700 text-sm">
                                                                {product.quantity}
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[product.status]}`}>
                                                                    {product.status}
                                                                </span>
                                                            </td>
                            </tr>

                                        ))}


                        </tbody>

                    </table>

                </div>


            </div>

        </div>
    );
};

const StatCard = ({ title, value, change, icon }) => {
    return (
        <div className="bg-white border border-gray-200 rounded-2xl p-5">

            <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{title}</p>

                <div className="w-10 h-10 rounded-xl bg-[#E8F7F0] flex items-center justify-center">
                    {icon}
                </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mt-4">
                {value}
            </h2>

            <p className="text-xs text-gray-500 mt-2">
                {change}
            </p>

        </div>
    );
};

const InventoryStatus = ({ label, count, percentage, color }) => {
    return (
        <div>
            <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">{label}</span>

                <span className="font-medium text-gray-900">
                    {count}
                </span>
            </div>

            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                    className={`h-full ${color} rounded-full`}
                    style={{ width: percentage }}
                />
            </div>
        </div>
    );
};



export default OwnerDashboard;