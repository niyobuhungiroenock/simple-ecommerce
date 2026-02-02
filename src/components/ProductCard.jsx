import { useCart } from "../context/CartContext"

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()

  return (
    <div className="border rounded p-4 flex flex-col items-center shadow hover:shadow-lg transition">
      <img src={product.image} alt={product.title} className="h-40 object-contain mb-2" />
      <h2 className="font-semibold text-lg">{product.title}</h2>
      <p className="text-blue-600 font-bold">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-2 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard
