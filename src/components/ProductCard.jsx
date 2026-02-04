import { Link } from "react-router";

const ProductCard = ({ product }) => {
  return (
    <Link to={`/products/${product.slug}`}>
  <div className="card bg-base-100 shadow-xl h-full">
    <figure className="h-48">
      <img
        src={product.image}
        alt={product.title}
        className="h-full w-full object-cover"
      />
    </figure>

    <div className="card-body flex flex-col">
      {/* Title – clamp to 2 lines */}
      <h2 className="card-title line-clamp-2">
        {product.title}
      </h2>

      <p className="font-semibold">৳ {product.price}</p>

      {/* Sizes – fixed height */}
      <div className="flex gap-2 text-sm min-h-[28px] flex-wrap">
        {product.sizes.map(size => (
          <span key={size} className="badge badge-outline">
            {size}
          </span>
        ))}
      </div>

      {/* Rating – fixed height */}
      <p className="mt-auto min-h-[24px]">
        ⭐ {product.average_rating ?? "No rating"}
      </p>
    </div>
  </div>
</Link>

  );
};

export default ProductCard;
