import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity } = item;

  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
      <img
        src={product.image}
        alt={product.name}
        className="w-20 h-20 object-cover rounded-lg"
      />

      <div className="flex-1 min-w-0">
        <h3 className="font-serif font-semibold text-coffee-900 truncate">
          {product.name}
        </h3>
        <p className="text-sm text-coffee-500">
          {product.roast_level} Roast &middot; {product.weight}
        </p>
        <p className="text-coffee-700 font-bold mt-1">
          ${product.price.toFixed(2)}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(product.id, quantity - 1)}
          className="p-1.5 rounded-lg bg-coffee-100 hover:bg-coffee-200 text-coffee-700 transition-colors"
          aria-label="Decrease quantity"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="w-8 text-center font-semibold text-coffee-900">
          {quantity}
        </span>
        <button
          onClick={() => updateQuantity(product.id, quantity + 1)}
          className="p-1.5 rounded-lg bg-coffee-100 hover:bg-coffee-200 text-coffee-700 transition-colors"
          aria-label="Increase quantity"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="text-right">
        <p className="font-bold text-coffee-900">
          ${(product.price * quantity).toFixed(2)}
        </p>
        <button
          onClick={() => removeFromCart(product.id)}
          className="text-red-400 hover:text-red-600 transition-colors mt-1"
          aria-label="Remove item"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default CartItem;
