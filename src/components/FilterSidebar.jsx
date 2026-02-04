import { useEffect, useState } from "react";
import { FaFilter } from "react-icons/fa";
import api from "../api/axios";

const FilterSidebar = ({ filters, setFilters }) => {

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

    const [sizes, setSizes] = useState([]);
    const [categories, setCategories] = useState([]);

  useEffect(() => {
    // Fetch sizes from backend
    api.get("/product/sizes/") // replace with your URL
      .then(res => setSizes(res.data))
      .catch(err => console.error(err));
  }, []);

    useEffect(() => {
    // Fetch sizes from backend
    api.get("/product/category/") // replace with your URL
      .then(res => setCategories(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="col-span-12 md:col-span-2 p-4 bg-base-200 rounded-lg">
      <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
        <FaFilter /> Filters
      </h2>
      {/* Category */}
       <select
      name="category"
      className="select select-bordered w-full mb-3"
      onChange={handleChange}
    >
      <option value="">All Categories</option>
      {categories.map((category) => (
        <option key={category.name} value={category.name}>{category.name}</option>
      ))}
    </select>

      {/* Gender */}
      <select
        name="gender"
        className="select select-bordered w-full mb-3"
        onChange={handleChange}
      >
        <option value="">All Genders</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      {/* Size */}
       <select
      name="size"
      className="select select-bordered w-full mb-3"
      onChange={handleChange}
    >
      <option value="">All Sizes</option>
      {sizes.map((size) => (
        <option key={size} value={size}>{size}</option>
      ))}
    </select>

      {/* Price */}
      <input
        type="number"
        name="min_price"
        placeholder="Min Price"
        className="input input-bordered w-full mb-3"
        onChange={handleChange}
      />
      <input
        type="number"
        name="max_price"
        placeholder="Max Price"
        className="input input-bordered w-full mb-3"
        onChange={handleChange}
      />

      {/* Rating */}
      <select
        name="rating"
        className="select select-bordered w-full"
        onChange={handleChange}
      >
        <option value="">All Ratings</option>
        <option value="1">1 ★+</option>
        <option value="2">2 ★+</option>
        <option value="3">3 ★+</option>
        <option value="4">4 ★+</option>
      </select>
    </div>
  );
};

export default FilterSidebar;
