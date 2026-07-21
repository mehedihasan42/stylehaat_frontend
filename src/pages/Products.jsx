import { useEffect, useState } from "react";
import api from "../api/axios";
import FilterSidebar from "../components/FilterSidebar";
import ProductGrid from "../components/ProductGrid";
import NavBar from "../common/NavBar";
import { FiFilter } from "react-icons/fi";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(true);
  const [showFilter, setShowFilter] = useState(false); // 🔥 control drawer
  const [sizes, setSizes] = useState([]);

  useEffect(() => {
    api.get("product/category/")
      .then(res => setCategories(res.data));
  }, []);

  useEffect(() => {
    setLoading(true);
    api.get("/product/products/", { params: filters })
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      });
  }, [filters]);

  useEffect(() => {
    Promise.all([
      api.get("product/category/"),
      api.get("/product/sizes/")
    ]).then(([catRes, sizeRes]) => {
      setCategories(catRes.data);
      setSizes(sizeRes.data);
    });
  }, []);


  return (
    <>
      <NavBar />

      <div className="container mx-auto px-4 py-6">

        {/* 🔥 Mobile Filter Button */}
        <div className="flex justify-between items-center md:hidden">

          <button
            onClick={() => setShowFilter(true)}
            className="btn btn-outline flex items-center gap-2 px-4 py-2  text-black font-bold rounded-lg mt-12"
          >
            <FiFilter />
            Filter
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* ✅ Desktop Sidebar */}
          <div className="hidden md:block md:col-span-3">
            <FilterSidebar
              filters={filters}
              setFilters={setFilters}
              categories={categories}
              sizes={sizes}
            />
          </div>

          {/* ✅ Products */}
          <div className="md:col-span-9">
            <ProductGrid products={products} loading={loading} />
          </div>
        </div>

        {/* 🔥 Mobile Drawer */}
        {showFilter && (
          <div className="fixed inset-0 z-50 flex">

            {/* Overlay */}
            <div
              className="fixed inset-0 bg-opacity-40"
              onClick={() => setShowFilter(false)}
            ></div>

            {/* Sidebar */}
            <div className="relative w-3/4 max-w-xs bg-white h-full p-4 shadow-lg z-50">

              <div className="flex justify-between items-center lg:mb-4">
                <h2 className="text-lg font-semibold">Filters</h2>
                <button
                  onClick={() => setShowFilter(false)}
                  className="text-xl"
                >
                  ✕
                </button>
              </div>

              <FilterSidebar
                filters={filters}
                setFilters={setFilters}
                categories={categories}
                sizes={sizes}
              />
            </div>
          </div>
        )}

      </div>
    </>
  );
};

export default Products;