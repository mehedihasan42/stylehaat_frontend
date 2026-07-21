import ProductCard from "./ProductCard";

const ProductGrid = ({ products,loading }) => {
    if (loading) {
    return (
      <div className="flex justify-center mt-10">
        <progress className="progress w-56"></progress>
      </div>
    );
  }
  return (
    <div className="col-span-12 md:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
      {products.map(product => (
        <ProductCard key={product.id} product={product} loading={loading} />
      ))}
    </div>
  );
};

export default ProductGrid;