import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { CheckCircle, Package, ArrowLeft, Loader2 } from "lucide-react";

function ConfirmationPage() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrder() {
      try {
        const res = await fetch(`/api/orders/${orderId}`);
        if (res.ok) {
          const data = await res.json();
          setOrder(data);
        }
      } catch (err) {
        console.error("Failed to fetch order:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-coffee-500 animate-spin" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-serif font-bold text-coffee-900 mb-3">
          Order Not Found
        </h1>
        <p className="text-coffee-600 mb-8">
          We couldn't find an order with that ID.
        </p>
        <Link to="/" className="btn-primary inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      {/* Success Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-3xl font-serif font-bold text-coffee-900 mb-2">
          Order Confirmed!
        </h1>
        <p className="text-coffee-600">
          Thank you for your purchase, {order.customer_name}!
        </p>
      </div>

      {/* Order Details */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="bg-coffee-800 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-coffee-300 text-sm">Order ID</p>
              <p className="font-mono text-sm mt-1">{order.id}</p>
            </div>
            <div className="flex items-center gap-2 bg-coffee-700 px-3 py-1.5 rounded-full">
              <Package className="w-4 h-4" />
              <span className="text-sm font-medium capitalize">
                {order.order_status}
              </span>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Items */}
          <h3 className="font-serif font-semibold text-lg text-coffee-900 mb-4">
            Items Ordered
          </h3>
          <div className="space-y-3 mb-6">
            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center py-2 border-b border-coffee-100 last:border-0"
              >
                <div>
                  <p className="font-medium text-coffee-900">
                    {item.product_name}
                  </p>
                  <p className="text-sm text-coffee-500">Qty: {item.quantity}</p>
                </div>
                <p className="font-medium text-coffee-800">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="bg-coffee-50 rounded-xl p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-coffee-600">Subtotal</span>
              <span>${order.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-coffee-600">Tax</span>
              <span>${order.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-coffee-600">Shipping</span>
              <span>
                {order.shipping_cost === 0 ? (
                  <span className="text-green-600">Free</span>
                ) : (
                  `$${order.shipping_cost.toFixed(2)}`
                )}
              </span>
            </div>
            <div className="border-t border-coffee-200 pt-2 flex justify-between font-bold">
              <span className="text-coffee-900">Total</span>
              <span className="text-xl text-coffee-800">
                ${order.total.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Shipping Info */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-coffee-900 mb-2">
                Shipping Address
              </h4>
              <p className="text-sm text-coffee-600 leading-relaxed">
                {order.customer_name}
                <br />
                {order.shipping_address}
                <br />
                {order.shipping_city}
                {order.shipping_state && `, ${order.shipping_state}`}{" "}
                {order.shipping_zip}
                <br />
                {order.shipping_country}
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-coffee-900 mb-2">
                Contact Details
              </h4>
              <p className="text-sm text-coffee-600 leading-relaxed">
                {order.customer_email}
                {order.customer_phone && (
                  <>
                    <br />
                    {order.customer_phone}
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-center mt-8">
        <Link to="/" className="btn-primary inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default ConfirmationPage;
