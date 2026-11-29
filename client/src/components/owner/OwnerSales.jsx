import { Search, Plus, Receipt, DollarSign, ShoppingCart } from "lucide-react";

function OwnerSales() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Sales</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and track your business sales.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700">
          <Plus size={18} />
          New Sale
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Sales</p>
            <div className="rounded-xl bg-teal-50 p-2 text-teal-600">
              <ShoppingCart size={20} />
            </div>
          </div>
          <h2 className="mt-3 text-2xl font-semibold text-gray-900">0</h2>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Revenue</p>
            <div className="rounded-xl bg-green-50 p-2 text-green-600">
              <DollarSign size={20} />
            </div>
          </div>
          <h2 className="mt-3 text-2xl font-semibold text-gray-900">
            Rs. 0
          </h2>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Transactions</p>
            <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
              <Receipt size={20} />
            </div>
          </div>
          <h2 className="mt-3 text-2xl font-semibold text-gray-900">0</h2>
        </div>
      </div>

      {/* Search */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5">
        <div className="relative max-w-sm">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search sales..."
            className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          />
        </div>
      </div>

      {/* Sales Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-sm font-medium text-gray-500">
                  Sale ID
                </th>
                <th className="px-6 py-4 text-sm font-medium text-gray-500">
                  Customer
                </th>
                <th className="px-6 py-4 text-sm font-medium text-gray-500">
                  Items
                </th>
                <th className="px-6 py-4 text-sm font-medium text-gray-500">
                  Amount
                </th>
                <th className="px-6 py-4 text-sm font-medium text-gray-500">
                  Payment
                </th>
                <th className="px-6 py-4 text-sm font-medium text-gray-500">
                  Date
                </th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td colSpan="6" className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center">
                    <div className="mb-4 rounded-2xl bg-gray-100 p-4 text-gray-400">
                      <Receipt size={28} />
                    </div>

                    <h3 className="text-base font-medium text-gray-900">
                      No sales yet
                    </h3>

                    <p className="mt-1 max-w-sm text-sm text-gray-500">
                      Your sales transactions will appear here once you start
                      recording sales.
                    </p>

                    <button className="mt-5 flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700">
                      <Plus size={18} />
                      Record your first sale
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default OwnerSales;