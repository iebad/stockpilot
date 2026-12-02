
import { useEffect, useState } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend
} from "recharts";

import api from "../../services/api";

import {
    DollarSign,
    Package,
    TrendingUp,
    AlertTriangle
} from "lucide-react";

function OwnerAnalytics() {
    const [revenue, setRevenue] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const [revenueResponse, productsResponse] =
                    await Promise.all([
                        api.get("/api/analytics/revenue"),
                        api.get("/api/get-product")
                    ]);

                setRevenue(revenueResponse.data.revenue);
                setProducts(productsResponse.data.getProducts);

            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load analytics"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchAnalytics();
    }, []);

    // Revenue calculations
    const totalRevenue = revenue.reduce(
        (total, sale) => total + sale.revenue,
        0
    );

    // Product calculations
    const totalProducts = products.length;

    const totalStock = products.reduce(
        (total, product) => total + product.quantity,
        0
    );

    const stockValue = products.reduce(
        (total, product) =>
            total + product.price * product.quantity,
        0
    );

    const lowStock = products.filter(
        (product) => product.status === "Low Stock"
    ).length;

    const outOfStock = products.filter(
        (product) => product.status === "Out of Stock"
    ).length;

    const inStock = products.filter(
        (product) => product.status === "In Stock"
    ).length;

    const stockData = [
        { name: "In Stock", value: inStock },
        { name: "Low Stock", value: lowStock },
        { name: "Out of Stock", value: outOfStock }
    ];

    const stockColors = ["#22c55e", "#f59e0b", "#ef4444"];

    const stats = [
        {
            title: "Total Revenue",
            value: `Rs. ${totalRevenue.toLocaleString()}`,
            icon: DollarSign,
            color: "bg-green-100 text-green-600"
        },
        {
            title: "Total Products",
            value: totalProducts.toLocaleString(),
            icon: Package,
            color: "bg-blue-100 text-blue-600"
        },
        {
            title: "Stock Value",
            value: `Rs. ${stockValue.toLocaleString()}`,
            icon: TrendingUp,
            color: "bg-purple-100 text-purple-600"
        },
        {
            title: "Low / Out of Stock",
            value: `${lowStock + outOfStock}`,
            icon: AlertTriangle,
            color: "bg-orange-100 text-orange-600"
        }
    ];

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-64">
                <p className="text-gray-500">Loading analytics...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl">
                {error}
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Analytics
                </h1>

                <p className="text-gray-500 mt-1">
                    Monitor your business performance and inventory.
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                {stats.map((stat, index) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={index}
                            className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm"
                        >
                            <div className="flex items-center justify-between">

                                <div>
                                    <p className="text-sm text-gray-500">
                                        {stat.title}
                                    </p>

                                    <h2 className="text-xl font-bold text-gray-800 mt-2">
                                        {stat.value}
                                    </h2>
                                </div>

                                <div className={`p-3 rounded-xl ${stat.color}`}>
                                    <Icon size={22} />
                                </div>

                            </div>
                        </div>
                    );
                })}

            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

                {/* Revenue Chart */}
                <div className="xl:col-span-2 bg-white rounded-xl border border-gray-100 p-5 shadow-sm">

                    <div className="mb-6">
                        <h2 className="text-lg font-semibold text-gray-800">
                            Revenue Overview
                        </h2>

                        <p className="text-sm text-gray-500">
                            Revenue from completed sales over the last 30 days.
                        </p>
                    </div>

                    {revenue.length === 0 ? (
                        <div className="h-72 flex items-center justify-center text-gray-400">
                            No revenue data available yet.
                        </div>
                    ) : (
                        <div className="w-full h-72">

                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={revenue}>

                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        vertical={false}
                                    />

                                    <XAxis
                                        dataKey="date"
                                        tick={{ fontSize: 11 }}
                                    />

                                    <YAxis
                                        tickFormatter={(value) =>
                                            value >= 1000
                                                ? `${value / 1000}k`
                                                : value
                                        }
                                        tick={{ fontSize: 11 }}
                                    />

                                    <Tooltip
                                        formatter={(value) =>
                                            `Rs. ${Number(value).toLocaleString()}`
                                        }
                                    />

                                    <Line
                                        type="monotone"
                                        dataKey="revenue"
                                        stroke="#2563eb"
                                        strokeWidth={3}
                                        dot={{ r: 4 }}
                                        activeDot={{ r: 6 }}
                                    />

                                </LineChart>
                            </ResponsiveContainer>

                        </div>
                    )}

                </div>

                {/* Stock Distribution */}
                <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">

                    <h2 className="text-lg font-semibold text-gray-800">
                        Stock Distribution
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Current inventory status.
                    </p>

                    {totalProducts === 0 ? (
                        <div className="h-64 flex items-center justify-center text-gray-400">
                            No products available.
                        </div>
                    ) : (
                        <>
                            <div className="w-full h-64">

                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>

                                        <Pie
                                            data={stockData}
                                            dataKey="value"
                                            nameKey="name"
                                            cx="50%"
                                            cy="50%"
                                            outerRadius={85}
                                            innerRadius={55}
                                            paddingAngle={3}
                                        >
                                            {stockData.map((entry, index) => (
                                                <Cell
                                                    key={entry.name}
                                                    fill={stockColors[index]}
                                                />
                                            ))}
                                        </Pie>

                                        <Tooltip />
                                        <Legend />

                                    </PieChart>
                                </ResponsiveContainer>

                            </div>

                            <div className="space-y-3 mt-2">

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">In Stock</span>
                                    <span className="font-semibold">{inStock}</span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Low Stock</span>
                                    <span className="font-semibold">{lowStock}</span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Out of Stock</span>
                                    <span className="font-semibold">{outOfStock}</span>
                                </div>

                            </div>
                        </>
                    )}

                </div>

            </div>

            {/* Inventory Summary */}
            <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">

                <h2 className="text-lg font-semibold text-gray-800">
                    Inventory Summary
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                    Overview of your current inventory.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">

                    <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-500">
                            Total Stock Units
                        </p>

                        <h3 className="text-2xl font-bold text-gray-800 mt-2">
                            {totalStock.toLocaleString()}
                        </h3>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-500">
                            Total Inventory Value
                        </p>

                        <h3 className="text-2xl font-bold text-gray-800 mt-2">
                            Rs. {stockValue.toLocaleString()}
                        </h3>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default OwnerAnalytics;
