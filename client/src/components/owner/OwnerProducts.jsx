import { Search, Plus, Package, Trash, X } from "lucide-react";
import { useEffect } from "react";
import api from "../../services/api";
import { useState } from "react";
import { createPortal } from "react-dom";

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

    const [deleteProductId, setDeleteProductId] = useState(null);

    const [productNameError, setProductNameError] = useState(false);
    const [categoryError, setCategoryError] = useState(false);
    const [priceError, setPriceError] = useState(false);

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
        (product.productName || "").toLowerCase().includes(search.toLowerCase())
    );



    const handleEditForm = async () => {
      try {
        await api.patch(`/api/update-product/${editProduct}`, editForm);

        setProducts((prev) =>
          prev.map((product) =>
            product._id === editProduct ? { ...product, ...editForm } : product
          )
        );
        
        const response = await api.get("/api/get-product");
        if (Array.isArray(response.data.product)) {
          setProducts(response.data.product);
        }
        setEditProduct(null);
        window.location.reload();
      } catch (error) {
        console.error(error);
      }
    }

    const hanldeRemoveProduct = async () => {
      if(!deleteProductId) return;

      try {
        await api.delete(`/api/delete-product/${deleteProductId}`);
  
        setProducts((prev) => 
          prev.filter((product) => product._id !== deleteProductId)
        );
        setDeleteProductId(null);
        
      } catch (error) {
        console.error(error.message);
      }
    } 
      
    
    const statusStyles = {
        "In Stock": "dark:bg-emerald-950 bg-emerald-50 w-18 text-emerald-600",
        "Low Stock": "dark:bg-amber-950 bg-amber-50 w-21 text-amber-600",
        "Out of Stock": "dark:bg-red-950 bg-red-50 w-24 text-red-600"
    };
    
    return (
<>
      {deleteProductId && createPortal(
        <div className="fixed top-0 left-0 z-90 w-full h-full">
          <div className="flex flex-col w-full h-full justify-center">
          <div className="bg-black/50 backdrop-blur-sm w-full h-full" onClick={() => {
            setDeleteProductId(null)
          }}/>
            <div className="dark:bg-zinc-950 bg-white absolute rounded-4xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-5 flex flex-col items-center">
                <Trash size={30} color="#fb2c36"/>
                <h3 className="dark:text-[#f1f1f1] text-[#050505] text-2xl text-center my-3">Confirm Product Deletion</h3>
                <p className="text-gray-500 text-sm text-center mb-4">Are you sure you want to delete this product? <br />
                This action cannot be undone.
                </p>
                <div className="flex justify-center gap-2 my-2">
                  <button
                  className="border border-red-500 cursor-pointer hover:bg-red-500 hover:text-[#f1f1f1] transition-all text-red-500 px-10 py-2 rounded-full"
                  onClick={() => {
                    setDeleteProductId(null);
                  }}
                  >Cancel</button>
                  <button
                  className="bg-red-500 cursor-pointer text-[#f1f1f1] px-10 py-2 rounded-full"
                  onClick={hanldeRemoveProduct}
                  >Delete</button>
                </div>
            </div>
          </div>
        </div>,
        document.body
      )}

        <div className="space-y-6">

          {createPortal(            
            <div
                className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${productForm ? "visible" : "invisible"} `}
              >
             {/* Backdrop */}
                <div
                    className={`absolute inset-0 h-screen bg-black/50 backdrop-blur-sm transition-opacity duration-200 ${
                        productForm ? "opacity-100" : "opacity-0"
                    }`}
                    onClick={() => setProductForm(false)}
                ></div>
            
             {/* Form Modal */}
             <form
             onSubmit={addProduct}
               className={`relative z-10 w-full max-w-md rounded-4xl dark:bg-zinc-950 bg-white p-7 shadow-2xl transition-all duration-200  ${
                 productForm
                   ? "scale-100 opacity-100"
                   : "scale-95 opacity-0"
               }`}
             >
               {/* Header */}
               <div className="mb-6 flex items-center justify-between">
                 <div>
                   <h2 className="text-xl font-semibold dark:text-[#f1f1f1] text-[#050505]">
                     Add Product
                   </h2>
                   <p className="mt-1 text-sm text-gray-500">
                     Add a new product to your inventory.
                   </p>
                 </div>
             
               </div>
             
               {/* Form Fields */}
               <div className="flex flex-col gap-4">
             
                 {/* Product Name */}
                 <div>
                   <label className="mb-1.5 block text-sm font-medium dark:text-[#f1f1f1] text-[#050505]">
                     Product Name
                   </label>
             
                   <input
                     type="text"
                     required
                     placeholder="Enter product name"
                     className="w-full rounded-full border dark:text-[#f1f1f1] text-[#050505] dark:border-[#363636] border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931]"
                     value={productName}
                     onChange={(e) => {
                       setProductName(e.target.value);
                     }}
                   />
                 </div>
                   
                 {/* Category */}
                 <div>
                   <label className="mb-1.5 block text-sm font-medium dark:text-[#f1f1f1] text-[#050505]">
                     Category
                   </label>
                   
                   <input
                     type="text"
                     required
                     placeholder="Enter category"
                     className="w-full rounded-full border dark:text-[#f1f1f1] text-[#050505] dark:border-[#363636] border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931]"
                     value={category}
                     onChange={(e) => {
                       setCategory(e.target.value)
                     }}
                   />
                 </div>
                   
                 {/* Price & Quantity */}
                 <div className="grid grid-cols-2 gap-4">
                   
                   <div>
                     <label className="mb-1.5 block text-sm font-medium dark:text-[#f1f1f1] text-[#050505]">
                       Price (Rs.)
                     </label>
                   
                     <input
                       type="number"
                       placeholder="0.00"
                       min="0"
                       step="0.01"
                       required
                       className="w-full rounded-full border dark:text-[#f1f1f1] text-[#050505] dark:border-[#363636] border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931]"
                       value={price}
                       onChange={(e) => {
                           setPrice(e.target.value)
                       }}
                     />
                   </div>
                     
                   <div>
                     <label className="mb-1.5 block text-sm font-medium dark:text-[#f1f1f1] text-[#050505]">
                       Quantity
                     </label>
                     
                     <input
                       type="number"
                       placeholder="0"
                       min="0"
                       step="1"
                       required
                       className="w-full rounded-full border dark:text-[#f1f1f1] text-[#050505] dark:border-[#363636] border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931]"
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
               <div className="mt-6 flex justify-end gap-2 pt-5">
                 <button
                   type="button"
                   onClick={() => setProductForm(false)}
                   className="rounded-full border cursor-pointer dark:border-gray-500 px-4 py-2.5 text-sm font-medium text-gray-500 transition hover:text-[#f1f1f1] hover:bg-gray-500"
                 >
                   Cancel
                 </button>
             
                 <button
                   type="submit"
                   className="rounded-full bg-[#019c59] cursor-pointer px-5 py-2.5 text-sm font-medium text-white transition"
                 >
                   Add Product
                 </button>
               </div>
             </form>
            </div>,
            document.body
          )}



            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">

                {/* Total Products */}
                <div className="dark:bg-zinc-950 shadow-sm flex flex-col justify-between bg-white rounded-4xl p-5">
                    <p className="text-sm text-[#050505] dark:text-[#f1f1f1]">
                        Total Products
                    </p>

                    <h2 className="text-4xl font-semibold dark:text-[#f1f1f1] text-[#050505] mt-2">
                        {products.length}
                    </h2>
                </div>

                {/* In Stock */}
                <div className="bg-white dark:bg-zinc-950 flex flex-col justify-between shadow-sm rounded-4xl p-5">
                    <p className="text-sm text-[#050505] dark:text-[#f1f1f1]">
                        In Stock
                    </p>

                    <h2 className="text-4xl font-semibold text-emerald-600 mt-2">
                        {products.filter(p => p.status === "In Stock" ).length}
                    </h2>
                </div>

                {/* Out of Stock */}
                <div className="bg-white dark:bg-zinc-950 flex flex-col justify-between shadow-sm rounded-4xl p-5">
                    <p className="text-sm text-[#050505] dark:text-[#f1f1f1]">
                        Out of Stock
                    </p>

                    <h2 className="text-4xl font-semibold text-red-500 mt-2">
                        {products.filter(p => p.status === "Out of Stock").length}
                    </h2>
                </div>
                <div>
                      <button className="p-5 w-full h-full border hover:border-none hover:from-[#00b365] hover:via-[#008048] via-65% hover:to-[#005a33] bg-linear-to-tr shadow-sm gap-1 cursor-pointer flex flex-col justify-center items-center border-[#019c59] text-[#019c59] rounded-4xl hover:bg-[#019c59] hover:text-[#f1f1f1] transition"  onClick={() => {
                          setProductForm(true)
                        }}>
                          <Plus size={18}/>
                          Add Product
                      </button>
                </div>

            </div>

            {/* Products Section */}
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
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value)
                            }}
                            className="w-full pl-10 pr-4 py-2.5 border dark:text-[#f1f1f1] dark:border-[#363636] border-gray-300 rounded-full text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
                        />

                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">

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
                                <th>Actions</th>
                            </tr>
                        </thead>

                        {/* Empty State */}
                        <tbody className="divide-y dark:divide-[#0f0f0f] divide-gray-100">
                                        {filterProducts.map((product) => (
                            <tr key={product._id} className="dark:hover:bg-[#0505053f] hover:bg-gray-50 transition">
                                                        <td className="px-6 dark:text-[#f1f1f1] text-[#050505]">
                                                          {editProduct === product._id ? (
                                                            <input
                                                            type="text"
                                                            className="outline-1 outline-[#707070] focus:ring-3 focus:outline-[#019c59] transition-all focus:ring-[#019c5931] rounded-full w-25 py-1.5 pl-2"
                                                            value={editForm.productName}
                                                            onChange={(e) => {
                                                              setEditForm({ ...editForm, productName: e.target.value})
                                                            }}
                                                             />
                                                          ) : (
                                                        <span className="font-medium">
                                                            {product.productName}
                                                        </span>
                                                          )}
                                                        </td>
                                                            <td className="px-6 dark:text-[#f1f1f1] text-[#050505] text-sm">
                                                              {editProduct === product._id ? (
                                                                <input
                                                                type="text"
                                                                className="outline-1 outline-[#707070] focus:ring-3 focus:outline-[#019c59] transition-all focus:ring-[#019c5931] rounded-full w-25 py-1.5 pl-2"
                                                                value={editForm.category}
                                                                onChange={(e) => {
                                                                  setEditForm({ ...editForm, category : e.target.value})
                                                                }}
                                                                />
                                                              ) : (
                                                                product.category
                                                              )}
                                                            </td>
                                                            <td className="px-6 dark:text-[#f1f1f1] text-[#050505] text-sm">
                                                              {editProduct === product._id ? (
                                                                <input
                                                                type="number"
                                                                className="outline-1 outline-[#707070] focus:ring-3 focus:outline-[#019c59] transition-all focus:ring-[#019c5931] rounded-full w-25 py-1.5 pl-2"
                                                                value={editForm.price}
                                                                onChange={(e) => {
                                                                  setEditForm({ ...editForm, price : e.target.value})
                                                                }}
                                                                 />
                                                              ) : (
                                                                <div className="flex gap-1">
                                                                  Rs.
                                                                  <span>
                                                                  {product.price.toLocaleString()}
                                                                  </span>
                                                                </div>
                                                              )}
                                                            </td>
                                                            <td className="px-6 dark:text-[#f1f1f1] text-[#050505] text-sm">
                                                              {editProduct === product._id ? (
                                                                <input
                                                                type="number"
                                                                className="outline-1 outline-[#707070] focus:ring-3 focus:outline-[#019c59] transition-all focus:ring-[#019c5931] rounded-full w-25 py-1.5 pl-2"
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
                                                                <span className={`px-3 py-1 inline-block text-center rounded-full text-xs font-medium ${statusStyles[product.status]}`}>
                                                                    {product.status}
                                                                </span>
                                                            </td>
                                                            <td className="text-[#f1f1f1] text-sm my-2 flex gap-2 mr-4">
                                                              {editProduct === product._id ? (
                                                                <>
                                                                    <button
                                                                    className="bg-[#019c59] cursor-pointer py-2 px-4 rounded-full"
                                                                    onClick={handleEditForm}
                                                                    >Save</button>
                                                                    <button
                                                                    className="bg-zinc-950 dark:bg-[#f1f1f1] dark:text-[#050505] cursor-pointer py-2 px-4 rounded-full"
                                                                    onClick={() => {
                                                                      setEditProduct(null)
                                                                    }}
                                                                    >Cancel</button>
                                                                </>
                                                              ) : (
                                                                <>
                                                            <button className="bg-blue-600 cursor-pointer py-2 px-4 rounded-full" onClick={() => {
                                                              setEditProduct(product._id);

                                                              setEditForm({
                                                                productName : product.productName,
                                                                category : product.category,
                                                                price : product.price,
                                                                quantity : product.quantity
                                                              })
                                                            }}>Edit</button>
                                                            <button
                                                            type="button"
                                                            className="bg-red-500 cursor-pointer py-2 px-4 rounded-full"
                                                            onClick={() => {
                                                              setDeleteProductId(product._id)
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
</>

    );
};

export default OwnerProducts;