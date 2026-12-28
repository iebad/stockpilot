import { useEffect } from "react";
import { useState } from "react";
import api from "../../services/api";
import { useLocation, useNavigate } from "react-router-dom";
import {
    ResponsiveContainer,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    AreaChart,
    Area
} from "recharts";
import { Boxes, ChartCandlestick, Package, TrendingDown } from "lucide-react";



const OwnerDashboard = () => {
    const { key: routeKey } = useLocation();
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

const now = new Date();

const addedThisMonth = allProducts.filter((product) => {
  const created = product.createdAt
    ? new Date(product.createdAt)
    : product._id
      ? new Date(parseInt(String(product._id).slice(0, 8), 16) * 1000)
      : null;

  return (
    created &&
    created.getMonth() === now.getMonth() &&
    created.getFullYear() === now.getFullYear()
  );
}).length;


const inStock = allProducts.filter(p => p.status === "In Stock").length
const lowStock = allProducts.filter(p => p.status === "Low Stock").length
const OutOfStock = allProducts.filter(p => p.status === "Out of Stock").length
const total = Math.max(allProducts.length, 1);
const tickFormat = (value) => value >= 1000 ? `${value / 1000}k` : value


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

    
    const statusStyles = {
        "In Stock": "dark:bg-emerald-950 bg-emerald-50 text-emerald-600",
        "Low Stock": "dark:bg-amber-950 bg-amber-50 text-amber-600",
        "Out of Stock": "dark:bg-red-950 bg-red-50 text-red-600"
    };
    
    return (
        <div className="space-y-8">

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                <StatCard
                    title="Total Products"
                    value={allProducts.length.toLocaleString()}
                    change={`+${addedThisMonth} this Month`}
                    icon={Package}
                />

                <StatCard
                    title="Stock Value"
                    currency="Rs."
                    value={allProducts.reduce((total, product) => total + product.price * product.quantity, 0)}
                    change="Current inventory"
                    icon={ChartCandlestick}
                    
                />

                <StatCard
                    title="Total Units"
                    value={allProducts.reduce((sum,p) => sum + p.quantity, 0).toLocaleString()}
                   change={`Across ${products.length} products`}
                    icon={Boxes}
                />

                <StatCard
                    title="Low Stock Items"
                    value={allProducts.filter(p => p.status === "Low Stock").length.toLocaleString()}
                    change="Needs attention"
                    icon={TrendingDown}
                />

            </div>

            {/* Main dashboard sections */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

{/* Sales Overview */}
<div className="xl:col-span-2 dark:bg-zinc-950 bg-white shadow-md rounded-4xl p-6">

    <div className="mb-6">
        <h3 className="font-semibold text-2xl text-[#050505] dark:text-[#f1f1f1]">
            Sales Overview
        </h3>

        <p className="text-sm text-gray-500 mt-1">
            Revenue from completed sales over the last 30 days.
        </p>
    </div>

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

</div>
                {/* Inventory status */}
<div>

<div className="dark:bg-zinc-950 bg-white rounded-4xl p-6 shadow-md">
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
                className={`relative flex h-full min-h-75 shadow-md mt-2 flex-col items-center overflow-hidden rounded-4xl px-3 pt-5 text-[#f1f1f1] ${item.bg}`}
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

            {/* Recent activity */}
            <div className="bg-white dark:bg-zinc-950 shadow-md rounded-4xl mt-12 overflow-hidden">

                <div className="p-6 flex items-center justify-between">
                    <div>
                        <h3 className="font-semibold text-2xl dark:text-[#f1f1f1] text-[#050505]">
                            Recent Products
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                            Recently added products
                        </p>
                    </div>

                    <button className="text-sm cursor-pointer font-medium text-[#019c59] hover:underline"
                    onClick={() => {
                        navigate("/owner/products")
                    }}
                    >
                        View all
                    </button>
                </div>

                <div className="overflow-x-auto pb-5">

                    <table className="w-full text-sm">

                        {/* Table Header */}
                        <thead className="dark:bg-[#0505053f] bg-gray-50">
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
                        <tbody className="divide-y dark:divide-[#0f0f0f] divide-gray-100">
                                        {products.map((product) => (
                            <tr className="dark:hover:bg-[#0505053f] hover:bg-gray-50 transition">


                                                        <td className="px-6 py-4">
                                                        <span className="font-medium dark:text-[#f1f1f1] text-[#050505]">
                                                            {product.productName}
                                                        </span>
                                                        </td>
                                                            <td className="px-6 py-4 dark:text-[#f1f1f1] text-[#050505] text-sm">
                                                                {product.category}
                                                            </td>
                                                            <td className="px-6 py-4 dark:text-[#f1f1f1] text-[#050505] text-sm">
                                                                Rs. {product.price.toLocaleString()}
                                                            </td>
                                                            <td className="px-6 py-4 dark:text-[#f1f1f1] text-[#050505] text-sm">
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

const StatCard = ({ title, currency, value, change, icon }) => {
    const Icon = icon;
    return (
        <div className="group dark:bg-zinc-950 bg-white rounded-4xl p-5 first:from-[#00b365] first:via-[#008048] first:via-65% first:to-[#005a33] first:bg-linear-to-tr shadow-sm">

            <div className="flex items-center justify-between">
                <p className="text-sm dark:text-[#f1f1f1] text-[#050505] group-first:text-white">{title}</p>

                <div className="w-10 h-10 rounded-xl dark:text-[#f1f1f1] text-[#050505] group-first:text-[#050505] dark:bg-[#050505] bg-gray-50 group-first:bg-gray-50 flex items-center justify-center">
                    <Icon />
                </div>
            </div>

            <h2 className="text-3xl font-bold dark:text-[#f1f1f1] text-[#050505] group-first:text-white mt-4 flex gap-2">
                {currency}
                 {
                //  typeof value === "number"
                //         ? value >= 1_000_000_000
                //           ? `${(value / 1_000_000_000).toFixed(1).replace(/\.0$/, "")}B`
                //           : value >= 1_000_000
                //             ? `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
                //             : value >= 1000
                //               ? `${(value / 1000).toFixed(1).replace(/\.0$/, "")}k`
                //               : value
                //         : 
                        value.toLocaleString()}
            </h2>
            <p className="text-sm font-light mt-1 group-first:text-[#f1f1f1] text-gray-500">
                {change}
            </p>

        </div>
    );
};


export default OwnerDashboard;