import { useEffect, useState } from "react";
import api from "../api/axios";
import FilterSidebar from "../components/FilterSidebar";
import ProductGrid from "../components/ProductGrid";
import NavBar from "../common/NavBar";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    api.get("product/category/")
      .then(res => setCategories(res.data));
  }, []);

  useEffect(() => {
    api.get("/product/products/", { params: filters })
      .then(res => setProducts(res.data));
  }, [filters]);


  return (
    <>
    <NavBar />
    <div className="container mx-auto px-4 py-6">
      <div className="grid grid-cols-12 gap-6">
        <FilterSidebar
          filters={filters}
          setFilters={setFilters}
          categories={categories}
        />
        <ProductGrid products={products} />
      </div>
    </div>
    </>
  );
};

export default Products;
