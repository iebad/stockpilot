
import { Search, Plus, DollarSign, ShoppingCart, ArrowLeftRight, ArrowRight, ChevronDown, Trash } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../../services/api";
import { createPortal } from "react-dom";

function OwnerSales() {

    const [sales, setSales] = useState([]);
    const [products, setProducts] = useState([]);

    const [saleForm, setSaleForm] = useState(false);

    const [cancelSales, setCancelSales] = useState(null);

    const [customerName, setCustomerName] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("Cash");

    const [items, setItems] = useState([
        { product: "", quantity: 1 }
    ]);

    const [search, setSearch] = useState("");
    const [error, setError] = useState("");

    // Fetch Products
    useEffect(() => {
        const getProducts = async () => {
            try {
                const response = await api.get("/api/get-product");
                setProducts(response.data.getProducts);
            } catch (error) {
                console.error("Failed to load products");
            }
        };

        getProducts();
    }, []);

    // Add Product Row
    const addItem = () => {
        setItems([...items, { product: "", quantity: 1 }]);
    };

    // Remove Product Row
    const removeItem = (index) => {
        setItems(items.filter((_, i) => i !== index));
    };

    // Update Product Row
    const updateItem = (index, field, value) => {
        const updatedItems = [...items];

        updatedItems[index][field] = value;

        setItems(updatedItems);
    };

    // Calculate Total
    const totalAmount = items.reduce((total, item) => {
        const selectedProduct = products.find(
            (product) => product._id === item.product
        );

        return total + (
            selectedProduct
                ? selectedProduct.price * Number(item.quantity)
                : 0
        );
    }, 0);


    useEffect(() => {
      const getSales = async () => {
        const response = await api.get("/api/get-sales");
        
        setSales(response.data.getSales);
      }
      

      getSales();
    }, []);

    const salesCancel = async () => {
        if(!cancelSales) return;
      try {
          await api.patch(`/api/cancel-sales/${cancelSales}`);
              setSales((prev) =>
      prev.map((sale) => sale._id === cancelSales ? { ...sale, status: "Cancelled" } : sale)
    );
          setCancelSales(null)
      } catch (error) {
        console.error(error.message);
      }


    }
    
    // Create Sale
    const addSale = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await api.post("/api/sales", {
                customerName: customerName || "Walk-in Customer",
                paymentMethod,
                totalAmount,
                items: items.map((item) => ({
                    product: item.product,
                    quantity: Number(item.quantity)
                }))
            });

            setSaleForm(false);
            window.location.reload();

        } catch (error) {
            setError(
                error.response?.data?.message || "Failed to record sale"
            );
        }
    };


    // Search Sales
    const filterSales = sales.filter((sale) =>
        sale.customerName?.toLowerCase().includes(search.toLowerCase()) ||
        sale._id.slice(-6)?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
              {cancelSales && createPortal(
        <div className="fixed top-0 left-0 z-90 w-full h-full">
          <div className="flex flex-col w-full h-full justify-center">
          <div className="bg-black/50 backdrop-blur-sm w-full h-full"
          onClick={() => {
            setCancelSales(null)
          }}
          />
            <div className="dark:bg-zinc-950 bg-white absolute rounded-4xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-5 flex flex-col items-center">
                <Trash size={30} color="#fb2c36"/>
                <h3 className="dark:text-[#f1f1f1] text-[#050505] text-2xl text-center my-3">Confirm Sales Cancellation</h3>
                <p className="text-gray-500 text-sm text-center mb-4">Are you sure you want to cancel this sales? <br />
                This action cannot be undone.
                </p>
                <div className="flex justify-center gap-2 my-2">
                  <button
                  className="border border-red-500 cursor-pointer hover:bg-red-500 hover:text-[#f1f1f1] transition-all text-red-500 px-10 py-2 rounded-full"
                  onClick={() => {
                    setCancelSales(null)
                  }}
                  >Cancel</button>
                  <button
                  className="bg-red-500 cursor-pointer text-[#f1f1f1] px-10 py-2 rounded-full"
                  onClick={salesCancel}
                  >Delete</button>
                </div>
            </div>
          </div>
        </div>,
        document.body
      )}
        <div className="space-y-6">
            {/* New Sale Popup */}
            {createPortal(
            <div
                className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${
                    saleForm ? "visible" : "invisible"
                }`}
            >

                {/* Backdrop */}
                <div
                    className={`absolute inset-0 h-screen bg-black/50 backdrop-blur-sm transition-opacity duration-200 ${
                        saleForm ? "opacity-100" : "opacity-0"
                    }`}
                    onClick={() => setSaleForm(false)}
                ></div>

                {/* Form Modal */}
                <form
                    onSubmit={addSale}
                    className={`relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl dark:bg-zinc-950 bg-white p-6 shadow-2xl transition-all duration-200 ${
                        saleForm
                            ? "scale-100 opacity-100"
                            : "scale-95 opacity-0"
                    }`}
                >

                    {/* Header */}
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-semibold text-[#050505] dark:text-[#f1f1f1]">
                                New Sale
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Record a new sales transaction.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">

                        {/* Customer Name */}
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-[#050505] dark:text-[#f1f1f1]">
                                Customer Name
                            </label>

                            <input
                                type="text"
                                placeholder="Walk-in Customer"
                                value={customerName}
                                onChange={(e) => setCustomerName(e.target.value)}
                                className="w-full px-4 py-3 border dark:text-[#f1f1f1] dark:border-[#363636] border-gray-300 rounded-full text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
                            />
                        </div>

                        {/* Payment Method */}
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-[#050505] dark:text-[#f1f1f1]">
                                Payment Method
                            </label>
                            <div className="relative group rounded-2xl">
                            <select
                                value={paymentMethod}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                                className="w-full border bg-transparent cursor-pointer appearance-none text-[#050505] dark:text-[#f1f1f1] px-4 py-3 dark:border-[#363636] border-gray-300 rounded-full text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
                            >
                                <option className="bg-white dark:bg-zinc-950 hover:bg-red-500" value="Cash">Cash</option>
                                <option className="bg-white dark:bg-zinc-950 hover:bg-red-500" value="Card">Card</option>
                                <option className="bg-white dark:bg-zinc-950 hover:bg-red-500" value="Bank Transfer">Bank Transfer</option>
                            </select>
                                <ChevronDown size={20} className="absolute top-1/2 -translate-y-1/2 right-3 text-[#050505] dark:text-[#f1f1f1] group-focus-within:rotate-180 transition-all duration-300"/>
                            </div>
                        </div>

                        {/* Products */}
                        <div>
                            <div className="mb-3 flex items-center justify-between">
                                <label className="text-sm font-medium text-[#050505] dark:text-[#f1f1f1]">
                                    Products
                                </label>

                                <button
                                    type="button"
                                    onClick={addItem}
                                    className="flex items-center gap-1 text-sm font-medium cursor-pointer text-[#019c59] hover:text-[#019c59]/90"
                                >
                                    <Plus size={16} />
                                    Add Product
                                </button>
                            </div>

                            <div className="flex flex-col gap-3">

                                {items.map((item, index) => {

                                    const selectedProduct = products.find(
                                        (product) => product._id === item.product
                                    );

                                    return (
                                        <div
                                            key={index}
                                            className="rounded-4xl border border-gray-50 dark:border-zinc-800 p-4"
                                        >

                                            <div className="flex items-center gap-2">
                                                <div className="relative group">
                                                <select
                                                    required
                                                    value={item.product}
                                                    onChange={(e) =>
                                                        updateItem(index, "product", e.target.value)
                                                    }
                                                    className="w-full border bg-transparent cursor-pointer appearance-none text-[#050505] dark:text-[#f1f1f1] px-4 py-3 dark:border-[#363636] border-gray-300 rounded-full text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
                                                >
                                                    <option value="">
                                                        Select Product
                                                    </option>

                                                    {products.map((product) => (
                                                        <option
                                                            key={product._id}
                                                            value={product._id}
                                                            disabled={product.quantity <= 0}
                                                            className="dark:bg-zinc-950 bg-white"
                                                        >
                                                            {product.productName} - Rs. {product.price}
                                                        </option>
                                                    ))}
                                                </select>
                                                    <ChevronDown size={20} className="absolute top-1/2 -translate-y-1/2 right-3 text-[#050505] dark:text-[#f1f1f1] group-focus-within:rotate-180 transition-all duration-300"/>
                                                </div>

                                                {items.length > 1 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => removeItem(index)}
                                                        className="rounded-full px-3.25 py-2 text-red-500 transition cursor-pointer hover:bg-red-100 dark:hover:bg-red-950"
                                                    >
                                                        ✕
                                                    </button>
                                                )}

                                            </div>

                                            <div className="mt-3 grid grid-cols-2 gap-4">

                                                {/* Quantity */}
                                                <div>
                                                    <label className="mb-1 block text-xs text-gray-500">
                                                        Quantity
                                                    </label>

                                                    <input
                                                        type="number"
                                                        min="1"
                                                        max={selectedProduct?.quantity}
                                                        required
                                                        value={item.quantity}
                                                        onChange={(e) =>
                                                            updateItem(index, "quantity", e.target.value)
                                                        }
                                                       className="w-full px-4 py-3 border dark:text-[#f1f1f1] dark:border-[#363636] border-gray-300 rounded-full text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
                                                    />
                                                    {selectedProduct && (
                                                        <p className="mt-1 text-xs text-gray-400">
                                                            Available: {selectedProduct.quantity}
                                                        </p>
                                                    )}
                                                </div>

                                                {/* Subtotal */}
                                                <div className="text-right">
                                                    <label className="mb-1 block text-xs text-gray-500">
                                                        Subtotal
                                                    </label>

                                                    <p className="py-2.5 text-sm font-semibold text-[#050505] dark:text-[#f1f1f1]">
                                                        Rs. {
                                                            selectedProduct
                                                                ? selectedProduct.price * Number(item.quantity || 0)
                                                                : 0
                                                        }
                                                    </p>
                                                </div>

                                            </div>

                                        </div>
                                    );
                                })}

                            </div>
                        </div>

                        {/* Total */}
                        <div className="rounded-4xl bg-[#019c59]/10 p-5">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-[#019c59]">
                                    Total Amount
                                </span>

                                <span className="text-xl font-semibold text-[#019c59]">
                                    Rs. {totalAmount.toLocaleString()}
                                </span>
                            </div>
                        </div>

                    </div>

                    {error && (
                        <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    {/* Footer */}
                    <div className="mt-6 flex justify-end gap-3 pt-5">

                        <button
                            type="button"
                            onClick={() => setSaleForm(false)}
                            className="rounded-full border cursor-pointer dark:border-gray-500 px-4 py-2.5 text-sm font-medium text-gray-500 transition hover:text-[#f1f1f1] hover:bg-gray-500"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={items.some(
                                (item) =>
                                    !item.product ||
                                    Number(item.quantity) < 1 ||
                                    (products.find((p) => p._id === item.product)?.quantity ?? 0) < Number(item.quantity)
                            )}
                            className="rounded-full bg-[#019c59] cursor-pointer px-5 py-2.5 text-sm font-medium disabled:opacity-30 disabled:cursor-no-drop text-white transition"
                        >
                            Record Sale
                        </button>

                    </div>

                </form>
            </div>,
            document.body
            )}

            {/* Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                <div className="bg-white dark:bg-zinc-950 flex flex-col justify-between shadow-sm rounded-4xl p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm dark:text-[#f1f1f1] text-[#050505]">Total Sales</p>
                        <ShoppingCart size={20} className="dark:text-[#f1f1f1] text-[#050505]" />
                    </div>

                    <h2 className="mt-2 text-4xl font-semibold dark:text-[#f1f1f1] text-[#050505]">
                        {sales.filter((sale) => sale.status !== "Cancelled").length}
                    </h2>
                </div>

                <div className="bg-white dark:bg-zinc-950 flex flex-col justify-between shadow-sm rounded-4xl p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm dark:text-[#f1f1f1] text-[#050505]">Total Revenue</p>
                        <DollarSign size={20} className="dark:text-[#f1f1f1] text-[#050505]" />
                    </div>

                    <h2 className="mt-2 text-4xl font-semibold dark:text-[#f1f1f1] text-[#050505]">
                        Rs. {sales.filter((sale) => sale.status !== "Cancelled").reduce((total, sale) => total + sale.totalAmount, 0).toLocaleString()}
                    </h2>
                </div>

                <div className="bg-white dark:bg-zinc-950 flex flex-col justify-between shadow-sm rounded-4xl p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm dark:text-[#f1f1f1] text-[#050505]">Transactions</p>
                        <ArrowLeftRight size={20} className="dark:text-[#f1f1f1] text-[#050505]" />
                    </div>

                    <h2 className="mt-2 text-4xl font-semibold dark:text-[#f1f1f1] text-[#050505]">
                        {sales.filter((sale) => sale.status !== "Cancelled").length}
                    </h2>
                </div>
                <div>
                <button
                    onClick={() => {
                        setSaleForm(true);
                        setError("");
                    }}
                     className="p-5 w-full h-full border hover:border-none hover:from-[#00b365] hover:via-[#008048] via-65% hover:to-[#005a33] bg-linear-to-tr shadow-sm gap-1 cursor-pointer flex flex-col justify-center items-center border-[#019c59] text-[#019c59] rounded-4xl hover:bg-[#019c59] hover:text-[#f1f1f1] transition"
                >
                    <Plus size={18} />
                    New Sale
                </button>
                </div>

            </div>

            
            {/* Sales Table */}
            <div className="bg-white dark:bg-zinc-950 pb-2 rounded-4xl overflow-x-clip">
                {/* Search */}
                <div className="sticky top-0 dark:bg-zinc-950 bg-white rounded-t-4xl p-7 border-b dark:border-[#0f0f0f] border-gray-100">
                    <div className="relative max-w-sm">

                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                        />

                        <input
                            type="text"
                            placeholder="Search sales..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value)
                            }}
                            className="w-full pl-10 pr-4 py-2.5 border dark:text-[#f1f1f1] dark:border-[#363636] border-gray-300 rounded-full text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
                        />

                    </div>
                </div>


                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        {/* Table Header */}
                        <thead className="dark:bg-[#0505053f] bg-gray-50">
                            <tr className="text-left text-gray-500">
                                <th className="px-5 py-4 font-medium">
                                    Sale ID
                                </th>

                                <th className="px-5 py-4 font-medium">
                                    Customer
                                </th>

                                <th className="px-5 py-4 font-medium">
                                    Items
                                </th>

                                <th className="px-5 py-4 font-medium">
                                    Amount
                                </th>

                                <th className="px-5 py-4 font-medium">
                                    Payment
                                </th>
                                <th className="px-5 py-4 font-medium">
                                    Date
                                </th>
                                <th className="px-5 py-4 font-medium">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y dark:divide-[#0f0f0f] divide-gray-100">
                            {filterSales.length > 0 ? (
                                filterSales.map((sale) => (
                                    <tr key={sale._id} className="dark:hover:bg-[#0505053f] hover:bg-gray-50 transition">
                                        <td className="px-6 py-4 text-sm dark:text-[#f1f1f1] text-[#050505]">
                                            {sale._id.slice(-6).toUpperCase()}
                                        </td>

                                        <td className="px-6 py-4 text-sm dark:text-[#f1f1f1] text-[#050505]">
                                            {sale.customerName}
                                        </td>

                                        <td className="px-6 py-4 text-sm dark:text-[#f1f1f1] text-[#050505]">
                                            <div className="flex flex-col gap-1">
                                                {sale.items.map((item, index) => {
                                                    const selectedProduct =
                                                        typeof item.product === "object" && item.product !== null
                                                            ? item.product
                                                            : products.find(
                                                                (product) => product._id === item.product
                                                            );
                                                        
                                                    return (
                                                        <span key={item._id || index}>
                                                            {selectedProduct?.productName || "Product unavailable"}
                                                            <span className="ml-1 text-gray-500">
                                                                × {item.quantity}
                                                            </span>
                                                        </span>
                                                    );
                                                })}
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-sm dark:text-[#f1f1f1] text-[#050505]">
                                            <div className="flex gap-1">
                                                Rs.
                                                <span>
                                                   {sale.totalAmount.toLocaleString()}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-sm dark:text-[#f1f1f1] text-[#050505]">
                                            {sale.paymentMethod}
                                        </td>

                                        <td className="px-6 py-4 text-sm dark:text-[#f1f1f1] text-[#050505]">
                                            {new Date(sale.createdAt).toLocaleDateString()}
                                        </td>
                                        <td>
                                        <button             
                                        onClick={() => {
                                            setCancelSales(sale._id)
                                        }}
                                        disabled={sale.status === "Cancelled"}
                                        className="w-27 mx-4 px-3 my-4 py-2 text-sm text-white rounded-full"
                                        style={{backgroundColor : sale.status === "Cancelled" ? "#fb2c3650" : "#fb2c36", cursor : sale.status === "Cancelled" ? "no-drop" : "pointer"}}
                                         >
                                          {sale.status === "Cancelled" ? "Cancelled" : "Cancel Sales"}
                                        </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-16 text-center">
                                        <div className="flex flex-col items-center">
                                            <div className="mb-4 rounded-2xl bg-gray-100 dark:bg-black/50 p-4 text-[#050505] dark:text-[#f1f1f1]">
                                                <ArrowLeftRight size={28} />
                                            </div>

                                            <h3 className="text-base font-medium text-[#050505] dark:text-[#f1f1f1]">
                                                No sales yet
                                            </h3>

                                            <p className="mt-1 max-w-sm text-sm text-gray-500">
                                                Your sales transactions will appear here once you start recording sales.
                                            </p>

                                            <button
                                                onClick={() => setSaleForm(true)}
                                                className="mt-2 flex items-center cursor-pointer gap-2 group from-[#00b365] via-[#008048] via-65% to-[#005a33] bg-linear-to-tr text-white px-5 py-3 rounded-full font-light transition shadow-lg shadow-[#145C48]/20"
                                            >
                                                <Plus size={18} />
                                                Record your first sale
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

            </div>

        </div>
        </>
    );
}

export default OwnerSales;
