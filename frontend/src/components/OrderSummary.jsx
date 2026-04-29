import { useCart } from "../context/CartContext";
import { Truck } from "lucide-react";

function OrderSummary({ compact = false }) {
  const { items, subtotal, tax, shipping, total } = useCart();

  if (items.length === 0) return null;

  return (
    <div className={`bg-white rounded-2xl shadow-md ${compact ? "p-4" : "p-6"}`}>
      {!compact && (
        <h3 className="font-serif font-semibold text-lg text-coffee-900 mb-4">
          Order Summary
        </h3>
      )}

      {!compact && (
        <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
          {items.map((item) => (
            <div key={item.product.id} className="flex justify-between text-sm">
              <span className="text-coffee-700 truncate mr-2">
                {item.product.name} x {item.quantity}
              </span>
              <span className="text-coffee-900 font-medium whitespace-nowrap">
                ${(item.product.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="border-t border-coffee-100 pt-3 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-coffee-600">Subtotal</span>
          <span className="text-coffee-900">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-coffee-600">Tax (8%)</span>
          <span className="text-coffee-900">${tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-coffee-600 flex items-center gap-1">
            <Truck className="w-3.5 h-3.5" />
            Shipping
          </span>
          <span className="text-coffee-900">
            {shipping === 0 ? (
              <span className="text-green-600 font-medium">Free</span>
            ) : (
              `$${shipping.toFixed(2)}`
            )}
          </span>
        </div>
        {subtotal > 0 && subtotal < 50 && (
          <p className="text-xs text-coffee-500 italic">
            Free shipping on orders over $50
          </p>
        )}
        <div className="border-t border-coffee-200 pt-2 flex justify-between">
          <span className="font-serif font-semibold text-coffee-900">Total</span>
          <span className="font-bold text-xl text-coffee-800">
            ${total.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default OrderSummary;
