const OwnerDashboard = () => {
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

                <button className="bg-[#145C48] text-white px-5 py-3 rounded-xl hover:bg-[#104B3B] transition">
                    + Add Product
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                <StatCard
                    title="Total Products"
                    value="248"
                    change="+12 this month"
                    icon="📦"
                />

                <StatCard
                    title="Stock Value"
                    value="Rs. 845,200"
                    change="Current inventory"
                    icon="💰"
                />

                <StatCard
                    title="Total Sales"
                    value="Rs. 125,450"
                    change="+8.2% this month"
                    icon="↗️"
                />

                <StatCard
                    title="Low Stock Items"
                    value="12"
                    change="Needs attention"
                    icon="⚠️"
                />

            </div>

            {/* Main dashboard sections */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Sales overview */}
                <div className="xl:col-span-2 bg-white border border-gray-200 rounded-2xl p-6">

                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="font-semibold text-gray-900">
                                Sales Overview
                            </h3>

                            <p className="text-sm text-gray-500 mt-1">
                                Your sales performance
                            </p>
                        </div>

                        <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 outline-none">
                            <option>Last 7 days</option>
                            <option>Last 30 days</option>
                            <option>Last 12 months</option>
                        </select>
                    </div>

                    {/* Placeholder chart */}
                    <div className="h-64 bg-[#F8FAF9] rounded-xl flex items-center justify-center border border-dashed border-gray-300">
                        <p className="text-gray-400 text-sm">
                            Sales chart will appear here
                        </p>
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

                        <InventoryStatus
                            label="In Stock"
                            count="186"
                            percentage="75%"
                            color="bg-emerald-500"
                        />

                        <InventoryStatus
                            label="Low Stock"
                            count="42"
                            percentage="17%"
                            color="bg-amber-400"
                        />

                        <InventoryStatus
                            label="Out of Stock"
                            count="20"
                            percentage="8%"
                            color="bg-red-400"
                        />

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

                    <button className="text-sm font-medium text-[#145C48] hover:underline">
                        View all
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">

                        <thead className="bg-gray-50 text-gray-500 text-sm">
                            <tr>
                                <th className="px-6 py-4 font-medium">Product</th>
                                <th className="px-6 py-4 font-medium">Category</th>
                                <th className="px-6 py-4 font-medium">Price</th>
                                <th className="px-6 py-4 font-medium">Stock</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            <ProductRow
                                name="Wireless Headphones"
                                category="Electronics"
                                price="Rs. 8,500"
                                stock="24"
                                status="In Stock"
                            />

                            <ProductRow
                                name="Mechanical Keyboard"
                                category="Accessories"
                                price="Rs. 12,000"
                                stock="8"
                                status="Low Stock"
                            />

                            <ProductRow
                                name="Gaming Mouse"
                                category="Electronics"
                                price="Rs. 4,500"
                                stock="0"
                                status="Out of Stock"
                            />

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

const ProductRow = ({ name, category, price, stock, status }) => {

    const statusStyles = {
        "In Stock": "bg-emerald-50 text-emerald-700",
        "Low Stock": "bg-amber-50 text-amber-700",
        "Out of Stock": "bg-red-50 text-red-700"
    };

    return (
        <tr className="hover:bg-gray-50 transition">

            <td className="px-6 py-4">
                <span className="font-medium text-gray-900">
                    {name}
                </span>
            </td>

            <td className="px-6 py-4 text-gray-500 text-sm">
                {category}
            </td>

            <td className="px-6 py-4 text-gray-700 text-sm">
                {price}
            </td>

            <td className="px-6 py-4 text-gray-700 text-sm">
                {stock}
            </td>

            <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[status]}`}>
                    {status}
                </span>
            </td>

        </tr>
    );
};

export default OwnerDashboard;