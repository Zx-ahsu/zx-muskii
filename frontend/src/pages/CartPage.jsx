import { Link } from "react-router-dom";
import { ShoppingBag, ArrowLeft, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import OrderSummary from "../components/OrderSummary";

function CartPage() {
  const { items, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <ShoppingBag className="w-20 h-20 text-coffee-300 mx-auto mb-6" />
        <h1 className="text-3xl font-serif font-bold text-coffee-900 mb-3">
          Your Cart is Empty
        </h1>
        <p className="text-coffee-600 mb-8">
          Looks like you haven't added any coffee to your cart yet.
        </p>
        <Link to="/" className="btn-primary inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Browse Coffee
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-serif font-bold text-coffee-900">
          Shopping Cart
        </h1>
        <button
          onClick={clearCart}
          className="text-sm text-red-500 hover:text-red-700 transition-colors font-medium"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <CartItem key={item.product.id} item={item} />
          ))}

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-coffee-600 hover:text-coffee-800 transition-colors mt-4 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <div className="space-y-4">
          <OrderSummary />
          <Link
            to="/checkout"
            className="btn-primary w-full flex items-center justify-center gap-2 text-lg"
          >
            Proceed to Checkout
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
