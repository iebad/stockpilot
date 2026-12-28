
import { useEffect, useState } from "react";
import {
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend,
    Area,
    AreaChart
} from "recharts";

import api from "../../services/api";

import {
    DollarSign,
    Package,
    TrendingUp,
    AlertTriangle,
} from "lucide-react";
import { useLocation } from "react-router-dom";

function OwnerAnalytics() {
    const { key: routeKey } = useLocation();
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
    const inStock = products.filter(p => p.status === "In Stock").length
const lowStock = products.filter(p => p.status === "Low Stock").length
const OutOfStock = products.filter(p => p.status === "Out of Stock").length
const total = Math.max(products.length, 1);

const items = [
    {
        label: "In Stock",
        count: inStock,
        bg: "bg-[#019c59]",
        arch : "from-white/35 via-white/15 to-transparent",
    },
    {
        label: "Low Stock",
        count: lowStock,
        bg: "bg-zinc-950",
        arch : "from-white/35 via-white/15 to-transparent",
    },
    {
        label: "Out of Stock",
        count: OutOfStock,
        bg: "bg-red-600/90",
        arch : "from-white/35 via-white/15 to-transparent",
    },
]

    const stats = [
        {
            title: "Total Revenue",
            value: `Rs. ${totalRevenue.toLocaleString()}`,
            icon: DollarSign
        },
        {
            title: "Total Products",
            value: totalProducts.toLocaleString(),
            icon: Package
        },
        {
            title: "Stock Value",
            value: `Rs. ${stockValue.toLocaleString()}`,
            icon: TrendingUp
        },
        {
            title: "Low / Out of Stock",
            value: `${lowStock + OutOfStock}`,
            icon: AlertTriangle
        }
    ];


    if (error) {
        return (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl">
                {error}
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                {stats.map((stat, index) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={index}
                            className="dark:bg-zinc-950 bg-white rounded-4xl p-5 shadow-sm"
                        >
                        <div>
                            <div className="flex items-center justify-between">
                                    <p className="text-sm text-[#050505] dark:text-[#f1f1f1]">
                                        {stat.title}
                                    </p>
                                    
                                <div className={`p-2 rounded-xl dark:bg-black/50 dark:text-[#f1f1f1] text-[#050505] bg-gray-50`}>
                                    <Icon size={22} />
                                </div>

                                </div>
                                    <h2 className="text-4xl font-bold text-[#050505] dark:text-[#f1f1f1] mt-2">
                                        {stat.value}
                                    </h2>


                            </div>
                        </div>
                    );
                })}

            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

                {/* Revenue Chart */}
                <div className="xl:col-span-2 dark:bg-zinc-950 bg-white rounded-4xl p-5 shadow-sm">

                    <div className="mb-6">
                        <h2 className="text-2xl font-semibold text-[#050505] dark:text-[#f1f1f1]">
                            Revenue Overview
                        </h2>

                        <p className="text-sm text-gray-500">
                            Revenue from completed sales over the last 30 days.
                        </p>
                    </div>

                    {revenue.length === 0 ? (
                        <div className="h-72 text-sm flex items-center justify-center text-gray-400">
                            No revenue data available yet.
                        </div>
                    ) : (
    <div className="h-68">

        {revenue.length === 0 ? (
            <div className="h-full flex items-center justify-center">
                <p className="text-gray-400 text-sm">
                    No revenue data available yet.
                </p>
            </div>
        ) : (
                        <div className="w-full h-72">
{revenue.length > 0 && (
                    <div key={routeKey} className="animate-chart-reveal h-full w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={revenue}>
                                    <defs>
                                      <linearGradient id="strokeBottomGlow" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#019c59" stopOpacity={0.5} />
                                        <stop offset="100%" stopColor="#019c59" stopOpacity={0} />
                                      </linearGradient>
                                    </defs>

                                    <CartesianGrid
                                          stroke="#6a7282"
                                          strokeWidth={0.5}
                                          strokeOpacity={0.7}
                                          strokeDasharray="4 4"
                                    />

                                    <XAxis
                                        dataKey="date"
                                        tick={{ fontSize: 11 }}
                                        axisLine={false}
                                        tickLine={false}
                                    />

                                    <YAxis
                                        tickFormatter={(value) =>
                                            value >= 1000000000
                                                ? `${value / 1000000000}B`
                                                : value >= 1000000
                                                ? `${value / 1000000}M`
                                                : value >= 1000
                                                ? `${value / 1000}k`
                                                : value
                                        }
                                        tick={{ fontSize: 11 }}
                                        axisLine={false}
                                        tickLine={false}
                                    />

                                    <Tooltip
                                        formatter={(value) =>
                                            `Rs. ${Number(value).toLocaleString()}`
                                        }
                                        contentStyle={{
                                            backgroundColor: "white",
                                            borderColor : "#f1f1f1",
                                            borderRadius: "17px",
                                        }}
                                        cursor={{ className : "dark:stroke-[#f1f1f1] stroke-[#050505]", strokeWidth : '1'}}
                                        isAnimationActive={true}
                                        animationDuration={200}
                                        animationEasing="ease-in-out"
                                    />

                                    <Area
                                        type="monotone"
                                        dataKey="revenue"
                                        stroke="#019c59"
                                        strokeWidth={3}
                                        dot={{ r: 2 , opacity : 0.5}}
                                        activeDot={{ r: 6 }}
                                        fillOpacity={1}
                                        fill="url(#strokeBottomGlow)"
                                    />
                                    

                                </AreaChart>
                            </ResponsiveContainer>
                    </div>
)}

                        </div>
        )}

    </div>
                    )}

                </div>

                {/* Stock Distribution */}
<div>

<div className="dark:bg-zinc-950 bg-white rounded-4xl p-6 shadow-sm">
    <h3 className="font-semibold text-2xl dark:text-[#f1f1f1] text-[#050505]">
        Inventory Status
    </h3>

    <p className="text-sm text-gray-500 mt-1">
        Products stock summary
    </p>
</div>
    <div className="grid-cols-3 grid gap-2">
        {items.map((item) => {
            const pct = item.count === 0 ? 0 : Math.max(18, Math.round((item.count / total) * 78));
            return (
                <div key={item.label}
                className={`relative flex h-full min-h-75 shadow-sm mt-2 flex-col items-center overflow-hidden rounded-4xl px-3 pt-5 text-[#f1f1f1] ${item.bg}`}
                >
                    <span className="relative z-10 text-4xl text-[#f1f1f1]">
                        {item.count}
                    </span>
                    <span className="relative z-10 text-sm text-[#f1f1f1] text-center"
                    >{item.label}</span>
                    <div
                    style={{height: `${pct}%`}}
                    className={`absolute bottom-0 -translate-x-1/2 rounded-t-full bg-linear-to-b left-1/2 w-[62%] transition-all duration-500 ${item.arch}`}
                    >

                    </div>
                </div>
            )
        })}

    </div>
</div>

            </div>

            {/* Inventory Summary */}
            <div className="bg-white dark:bg-zinc-950 rounded-4xl p-5 shadow-sm">

                <h2 className="text2xl dark:text-[#f1f1f1] font-semibold text-[#050505]">
                    Inventory Summary
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                    Overview of your current inventory.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">

                    <div className="bg-gray-50 dark:bg-black/50 rounded-3xl p-5">
                        <p className="text-sm dark:text-[#f1f1f1] text-[#050505]">
                            Total Stock Units
                        </p>

                        <h3 className="text-4xl font-bold text-[#050505] dark:text-[#f1f1f1] mt-4">
                            {totalStock.toLocaleString()}
                        </h3>
                    </div>

                    <div className="bg-gray-50 dark:bg-black/50 rounded-3xl p-5">
                        <p className="text-sm dark:text-[#f1f1f1] text-[#050505]">
                            Total Inventory Value
                        </p>

                        <h3 className="text-4xl font-bold text-[#050505] dark:text-[#f1f1f1] mt-4">
                            Rs. {stockValue.toLocaleString()}
                        </h3>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default OwnerAnalytics;
