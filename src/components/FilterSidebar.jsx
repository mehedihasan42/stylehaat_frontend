import { useEffect, useState } from "react";
import { FaFilter } from "react-icons/fa";
import api from "../api/axios";

const FilterSidebar = ({ filters, setFilters, categories, sizes }) => {
  // const [sizes, setSizes] = useState([]);
  // const [categories, setCategories] = useState([]);
  // const [loading, setLoading] = useState(true);

  // Handle change
  const handleChange = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Reset filters
  const clearFilters = () => {
    setFilters({
      category: "",
      gender: "",
      size: "",
      min_price: "",
      max_price: "",
      rating: "",
    });
  };

  // Fetch data
  // useEffect(() => {
  //   setLoading(true);

  //   Promise.all([
  //     api.get("/product/sizes/"),
  //     api.get("/product/category/"),
  //   ])
  //     .then(([sizesRes, categoriesRes]) => {
  //       setSizes(sizesRes.data);
  //       setCategories(categoriesRes.data);
  //     })
  //     .catch((err) => console.error(err))
  //     .finally(() => setLoading(false));
  // }, []);

  return (
    <div className="col-span-12 md:col-span-3 p-4 bg-base-200 rounded-xl sticky top-4 h-fit shadow-md lg:mt-10">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <FaFilter /> Filters
        </h2>
        <button onClick={clearFilters} className="btn btn-xs btn-outline">
          Clear
        </button>
      </div>

      <>
        {/* Category */}
        <div className="mb-4">
          <p className="font-semibold mb-2">Category</p>
          <div className="space-y-1">
            {categories.map((cat) => (
              <label key={cat.name} className="cursor-pointer flex items-center gap-2">
                <input
                  type="radio"
                  name="category"
                  className="radio radio-primary"
                  checked={filters.category === cat.name}
                  onChange={() => handleChange("category", cat.name)}
                />
                <span>{cat.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Gender */}
        <div className="mb-4">
          <p className="font-semibold mb-2">Gender</p>
          <div className="flex gap-2">
            {["male", "female"].map((g) => (
              <button
                key={g}
                className={`btn btn-sm ${filters.gender === g ? "btn-primary" : "btn-outline"
                  }`}
                onClick={() => handleChange("gender", g)}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Size */}
        <div className="mb-4">
          <p className="font-semibold mb-2">Size</p>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                className={`btn btn-sm ${filters.size === size ? "btn-primary" : "btn-outline"
                  }`}
                onClick={() => handleChange("size", size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="mb-4">
          <p className="font-semibold mb-2">Price Range</p>

          <input
            type="range"
            min="0"
            max="5000"
            className="range range-primary"
            value={filters.max_price || 0}
            onChange={(e) => handleChange("max_price", e.target.value)}
          />

          <div className="flex justify-between text-sm mt-1">
            <span>0</span>
            <span>{filters.max_price || 0}</span>
          </div>
        </div>

        {/* Rating */}
        <div className="mb-2">
          <p className="font-semibold mb-2">Rating</p>
          <div className="rating">
            {[1, 2, 3, 4, 5].map((r) => (
              <input
                key={r}
                type="radio"
                name="rating"
                className="mask mask-star-2 bg-orange-400"
                checked={filters.rating == r}
                onChange={() => handleChange("rating", r)}
              />
            ))}
          </div>
        </div>
      </>
    </div>
  );
};

export default FilterSidebar;