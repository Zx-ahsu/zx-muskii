import { ShoppingCart, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const roastColors = {
    Light: "bg-amber-100 text-amber-800",
    "Light-Medium": "bg-amber-200 text-amber-900",
    Medium: "bg-orange-100 text-orange-800",
    "Medium-Dark": "bg-orange-200 text-orange-900",
    Dark: "bg-stone-200 text-stone-800",
  };

  return (
    <div className="card group">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              roastColors[product.roast_level] || "bg-coffee-200 text-coffee-800"
            }`}
          >
            {product.roast_level} Roast
          </span>
        </div>
        <button
          onClick={() => addToCart(product)}
          className="absolute bottom-3 right-3 bg-coffee-800 text-white p-3 rounded-full
                     opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0
                     transition-all duration-300 hover:bg-coffee-900 shadow-lg"
          aria-label={`Add ${product.name} to cart`}
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-serif font-semibold text-lg text-coffee-900 leading-tight">
            {product.name}
          </h3>
          <span className="text-lg font-bold text-coffee-700 whitespace-nowrap">
            ${product.price.toFixed(2)}
          </span>
        </div>

        <p className="text-coffee-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <span className="text-xs text-coffee-500 bg-coffee-100 px-2 py-1 rounded-full">
              {product.origin}
            </span>
            <span className="text-xs text-coffee-500 bg-coffee-100 px-2 py-1 rounded-full">
              {product.weight}
            </span>
          </div>
          <button
            onClick={() => addToCart(product)}
            className="flex items-center gap-1.5 text-sm font-medium text-coffee-700 hover:text-coffee-900 transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
