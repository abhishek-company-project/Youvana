import { useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Package,
  Layers,
  Boxes,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";

/* ================= MOCK DATA ================= */

const categories = ["All", "Skincare", "Haircare", "Makeup"];

const initialProducts = [
  {
    id: 1,
    name: "Vitamin C Serum",
    category: "Skincare",
    price: 1299,
    stock: 120,
  },
  {
    id: 2,
    name: "Hydrating Face Cream",
    category: "Skincare",
    price: 1199,
    stock: 80,
  },
  {
    id: 3,
    name: "Sunscreen SPF 50",
    category: "Skincare",
    price: 899,
    stock: 200,
  },
  {
    id: 4,
    name: "Hair Repair Mask",
    category: "Haircare",
    price: 999,
    stock: 65,
  },
];

/* ================= COMPONENT ================= */

export default function AdminProduct() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [open, setOpen] = useState(false);

  /* ================= KPI ================= */
  const totalStock = products.reduce((a, b) => a + b.stock, 0);

  /* ================= FILTER ================= */
  const filteredProducts = products.filter((p) => {
    const byName = p.name.toLowerCase().includes(search.toLowerCase());
    const byCategory = category === "All" || p.category === category;
    return byName && byCategory;
  });

  /* ================= ADD PRODUCT ================= */
  const handleAddProduct = (e) => {
    e.preventDefault();
    const form = e.target;

    const newProduct = {
      id: Date.now(),
      name: form.name.value,
      category: form.category.value,
      price: Number(form.price.value),
      stock: Number(form.stock.value),
    };

    setProducts([...products, newProduct]);
    setOpen(false);
    form.reset();
  };

  /* ================= DELETE ================= */
  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="p-4 md:p-6 space-y-6 bg-[#fafafa] min-h-screen">
      {/* KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <KpiCard title="Total Products" value={products.length} icon={Package} />
        <KpiCard
          title="Total Categories"
          value={categories.length - 1}
          icon={Layers}
        />
        <KpiCard title="Total Stock" value={totalStock} icon={Boxes} />
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-xl font-semibold">Products</h2>

<NavLink to={"/admin/products/add-product"}>
        <button
          // onClick={() => setOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#ff3ea5] text-white hover:opacity-90"
          >
          <Plus className="w-4 h-4" />
          Add Product
        </button>
          </NavLink>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#6b7280]" />
          <input
            type="text"
            placeholder="Search product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-[#ff3ea5]"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full md:w-52 px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-[#8b2cff]"
        >
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#f2e6f0] rounded-2xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#fff5fb] text-left">
            <tr>
              <th className="p-4">Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th className="text-right p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((p) => (
              
              <tr key={p.id} className="border-t">
                <NavLink to={"/admin/products/view-product"}>
                <td className="p-4 font-medium">{p.name}</td>
                <td>{p.category}</td>
                <td>₹{p.price}</td>
                <td>{p.stock}</td>
                <td className="p-4 flex justify-end gap-3">
                  <button className="text-[#8b2cff] hover:opacity-80">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteProduct(p.id)}
                    className="text-red-500 hover:opacity-80"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </NavLink>
              </tr>
            ))}

            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan="5" className="p-6 text-center text-[#6b7280]">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ADD PRODUCT MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 relative">
            <button
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 text-[#6b7280]"
            >
              <X />
            </button>

            <h3 className="text-lg font-semibold mb-4">
              Create New Product
            </h3>

            <form onSubmit={handleAddProduct} className="space-y-4">
              <input
                name="name"
                placeholder="Product name"
                required
                className="w-full px-3 py-2 border rounded-xl"
              />

              <select
                name="category"
                required
                className="w-full px-3 py-2 border rounded-xl"
              >
                <option value="">Select category</option>
                {categories
                  .filter((c) => c !== "All")
                  .map((c) => (
                    <option key={c}>{c}</option>
                  ))}
              </select>

              <input
                name="price"
                type="number"
                placeholder="Price"
                required
                className="w-full px-3 py-2 border rounded-xl"
              />

              <input
                name="stock"
                type="number"
                placeholder="Stock"
                required
                className="w-full px-3 py-2 border rounded-xl"
              />

              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-[#8b2cff] text-white hover:opacity-90"
              >
                Save Product
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= KPI CARD ================= */

function KpiCard({ title, value, icon: Icon }) {
  return (
    <div className="bg-white border border-[#f2e6f0] rounded-2xl p-5 flex items-center gap-4">
      <div className="p-3 rounded-xl bg-[#fff5fb]">
        <Icon className="w-6 h-6 text-[#ff3ea5]" />
      </div>
      <div>
        <p className="text-sm text-[#6b7280]">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}
