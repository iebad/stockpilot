import { Search, Plus, Package } from "lucide-react";
import { useEffect } from "react";
import api from "../../services/api";
import { useState } from "react";

const OwnerProducts = () => {

    const [products, setProducts] = useState([]);
    const [productForm, setProductForm] = useState(false);

    const [productName, setProductName] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [quantity, setQuantity] = useState("");

    const [search, setSearch] = useState("");
    
    const [error, setError] = useState("");

    const [editProduct, setEditProduct] = useState(null);

    const [editForm, setEditForm] = useState({
      productName : "",
      category : "",
      price : "",
      quantity : "",
    })



    useEffect(() => {
      const getProducts = async () => {
        try {
            const response = await api.get("/api/get-product");

            setProducts(response.data.getProducts)

        } catch (error) {
            console.error("Failed to Load Products")
        }
      }
    
        getProducts();
    }, [])


    const addProduct = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const response = await api.post("/api/product", {
                productName : productName,
                category : category,
                price : price,
                quantity : quantity
            });
            setProductForm(false);
            window.location.reload();
        } catch (error) {
                    setError("Failed to Add Product");
        }
    }

    const filterProducts = products.filter((product) => 
        product.productName.toLowerCase().includes(search.toLowerCase())
    );



    const handleEditForm = async () => {
      try {
        await api.patch(`/api/update-product/${editProduct}`, editForm);

        setEditProduct(null);

        window.location.reload();

        const response = await api.get("/api/get-product");
        setProducts(response.data.product);
      } catch (error) {
        console.error(error);
      }
    }

    const hanldeRemoveProduct = async (id) => {
      await api.delete(`/api/delete-product/${id}`);

      setProducts((prev) => {
        prev.filter((product) => product._id !== id)
      });

      window.location.reload()
    }
    
    const statusStyles = {
        "In Stock": "bg-emerald-50 text-emerald-700",
        "Low Stock": "bg-amber-50 text-amber-700",
        "Out of Stock": "bg-red-50 text-red-700"
    };
    
    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Products
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Manage your products and stock.
                    </p>
                </div>

                <button className="flex items-center gap-2 bg-[#0F3D3E] text-white px-4 py-2.5 rounded-xl hover:bg-[#164e4f] transition"  onClick={() => {
                        setProductForm(true)
                    }}>
                    <Plus size={18}/>
                    Add Product
                </button>
            </div>
            <div
  className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${
    productForm ? "visible" : "invisible"
  }`}
>
  {/* Backdrop */}
  <div
    className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity h-screen ${
      productForm ? "opacity-100" : "opacity-0"
    }`}
    onClick={() => setProductForm(false)}
  ></div>

  {/* Form Modal */}
  <form
  onSubmit={addProduct}
    className={`relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl transition-all duration-200 ${
      productForm
        ? "scale-100 opacity-100"
        : "scale-95 opacity-0"
    }`}
  >
    {/* Header */}
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">
          Add Product
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Add a new product to your inventory.
        </p>
      </div>

      <button
        type="button"
        onClick={() => setProductForm(false)}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
      >
        ✕
      </button>
    </div>

    {/* Form Fields */}
    <div className="flex flex-col gap-4">

      {/* Product Name */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-700">
          Product Name
        </label>

        <input
          type="text"
          required
          placeholder="Enter product name"
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          value={productName}
          onChange={(e) => {
            setProductName(e.target.value);
          }}
        />
      </div>

      {/* Category */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-700">
          Category
        </label>

        <input
          type="text"
          required
          placeholder="Enter category"
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value)
          }}
        />
      </div>

      {/* Price & Quantity */}
      <div className="grid grid-cols-2 gap-4">

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Price (Rs.)
          </label>

          <input
            type="number"
            placeholder="0.00"
            min="0"
            step="0.01"
            required
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
            value={price}
            onChange={(e) => {
                setPrice(e.target.value)
            }}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Quantity
          </label>

          <input
            type="number"
            placeholder="0"
            min="0"
            step="1"
            required
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
            value={quantity}
            onChange={(e) => {
                setQuantity(e.target.value)
            }}
          />
        </div>

      </div>
    </div>
    {error && (
      <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
        {error}
      </p>
    )}

    {/* Footer Buttons */}
    <div className="mt-6 flex justify-end gap-3 border-t border-gray-100 pt-5">
      <button
        type="button"
        onClick={() => setProductForm(false)}
        className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
      >
        Cancel
      </button>

      <button
        type="submit"
        className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700"
      >
        Add Product
      </button>
    </div>
  </form>
</div>


            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                {/* Total Products */}
                <div className="bg-white border border-gray-100 rounded-2xl p-5">
                    <p className="text-sm text-gray-500">
                        Total Products
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-900 mt-2">
                        {products.length}
                    </h2>
                </div>

                {/* In Stock */}
                <div className="bg-white border border-gray-100 rounded-2xl p-5">
                    <p className="text-sm text-gray-500">
                        In Stock
                    </p>

                    <h2 className="text-2xl font-semibold text-emerald-600 mt-2">
                        {products.filter(p => p.status === "In Stock" ).length}
                    </h2>
                </div>

                {/* Out of Stock */}
                <div className="bg-white border border-gray-100 rounded-2xl p-5">
                    <p className="text-sm text-gray-500">
                        Out of Stock
                    </p>

                    <h2 className="text-2xl font-semibold text-red-500 mt-2">
                        {products.filter(p => p.status === "Out of Stock").length}
                    </h2>
                </div>

            </div>

            {/* Products Section */}
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">

                {/* Search */}
                <div className="p-4 border-b border-gray-100">
                    <div className="relative max-w-sm">

                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value)
                            }}
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#0F3D3E] transition"
                        />

                    </div>
                </div>

                {/* Table */}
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
                                <th>Actions</th>
                            </tr>
                        </thead>

                        {/* Empty State */}
                        <tbody className="divide-y divide-gray-100">
                                        {filterProducts.map((product) => (
                            <tr key={product._id} className="hover:bg-gray-50 transition">


                                                        <td className="px-6 py-4">
                                                          {editProduct === product._id ? (
                                                            <input
                                                            type="text"
                                                            className="outline-1 outline-[#707070] rounded-sm w-25 pl-2"
                                                            value={editForm.productName}
                                                            onChange={(e) => {
                                                              setEditForm({ ...editForm, productName: e.target.value})
                                                            }}
                                                             />
                                                          ) : (
                                                        <span className="font-medium text-gray-900">
                                                            {product.productName}
                                                        </span>
                                                          )}
                                                        </td>
                                                            <td className="px-6 py-4 text-gray-500 text-sm">
                                                              {editProduct === product._id ? (
                                                                <input
                                                                type="text"
                                                                className="outline-1 outline-[#707070] rounded-sm w-25 pl-2"
                                                                value={editForm.category}
                                                                onChange={(e) => {
                                                                  setEditForm({ ...editForm, category : e.target.value})
                                                                }}
                                                                />
                                                              ) : (
                                                                product.category
                                                              )}
                                                            </td>
                                                            <td className="px-6 py-4 text-gray-700 text-sm">
                                                              {editProduct === product._id ? (
                                                                <input
                                                                type="number"
                                                                className="outline-1 outline-[#707070] rounded-sm w-25 pl-2"
                                                                value={editForm.price}
                                                                onChange={(e) => {
                                                                  setEditForm({ ...editForm, price : e.target.value})
                                                                }}
                                                                 />
                                                              ) : (
                                                                product.price
                                                              )}
                                                            </td>
                                                            <td className="px-6 py-4 text-gray-700 text-sm">
                                                              {editProduct === product._id ? (
                                                                <input
                                                                type="number"
                                                                className="outline-1 outline-[#707070] rounded-sm w-15 pl-2"
                                                                value={editForm.quantity}
                                                                onChange={(e) => {
                                                                  setEditForm({ ...editForm, quantity : e.target.value})
                                                                }}
                                                                 />
                                                              ) : (
                                                                product.quantity
                                                              )}
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[product.status]}`}>
                                                                    {product.status}
                                                                </span>
                                                            </td>
                                                            <td className="py-4 text-gray-700 text-sm flex gap-4">
                                                              {editProduct === product._id ? (
                                                                <>
                                                                    <button
                                                                    onClick={handleEditForm}
                                                                    >Save</button>
                                                                    <button
                                                                    onClick={() => {
                                                                      setEditProduct(null)
                                                                    }}
                                                                    >Cancel</button>
                                                                </>
                                                              ) : (
                                                                <>
                                                            <button onClick={() => {
                                                              setEditProduct(product._id);

                                                              setEditForm({
                                                                productName : product.productName,
                                                                category : product.category,
                                                                price : product.price,
                                                                quantity : product.quantity
                                                              })
                                                            }}>Edit</button>
                                                            <button
                                                            onClick={() => {
                                                              hanldeRemoveProduct(product._id)
                                                            }}
                                                            >Delete</button>
                                                            </>
                                                              )}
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

export default OwnerProducts;