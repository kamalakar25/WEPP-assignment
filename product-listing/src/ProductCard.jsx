function ProductCard({ product }) {
  return (
    <div className="border rounded-lg shadow-lg p-4 flex flex-col items-center hover:shadow-xl transition-shadow">
      <img
        src={product.image}
        alt={product.title}
        className="h-48 w-full object-contain mb-4"
      />
      <h2 className="text-lg font-semibold text-center h-20 overflow-hidden">
        {product.title}
      </h2>
      <p className="text-xl font-bold text-blue-600 mt-2">
        ${product.price.toFixed(2)}
      </p>
    </div>
  )
}

export default ProductCard