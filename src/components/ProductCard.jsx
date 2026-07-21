import { Link } from "react-router";
import { useState } from "react";
import { IoIosStar } from "react-icons/io";

const ProductCard = ({ product }) => {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <Link to={`/products/${product.slug}`}>
      <div className="card bg-base-100 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full group">

        {/* Image */}
        <figure className="h-52 overflow-hidden relative">
          {!imgLoaded && (
            <div className="skeleton absolute inset-0"></div>
          )}

          <img
            src={product.image}
            alt={product.title}
            onLoad={() => setImgLoaded(true)}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
              imgLoaded ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Quick View Button */}
          <button className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black text-white text-sm px-4 py-1 rounded-full opacity-0 group-hover:opacity-100 transition duration-300">
            View
          </button>
        </figure>

        {/* Content */}
        <div className="card-body flex flex-col p-4">

          {/* Title */}
          <h2 className="card-title text-base md:text-base line-clamp-2 group-hover:text-primary transition">
            {product.title}
          </h2>

          {/* Price */}
          <p className="font-bold text-lg text-primary">
            ৳ {product.price}
          </p>

          {/* Sizes */}
          <div className="flex gap-2 text-xs md:text-sm min-h-[28px] flex-wrap">
            {product.sizes?.slice(0, 4).map((size) => (
              <span
                key={size}
                className="badge badge-outline hover:badge-primary transition"
              >
                {size}
              </span>
            ))}
          </div>

          {/* Rating */}
          <div className="mt-auto flex items-center gap-1 text-sm">
            {product.average_rating ? (
              <>
                <IoIosStar className="text-yellow-400" />
                <span>{product.average_rating}</span>
              </>
            ) : (
              <span className="text-gray-400">No rating</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;