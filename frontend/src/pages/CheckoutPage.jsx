import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Lock, CreditCard, Loader2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import OrderSummary from "../components/OrderSummary";
import toast from "react-hot-toast";

function CheckoutPage() {
  const navigate = useNavigate();
  const { items, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    customer_name: "",
    customer_email: "",
    customer_phone: "",
    shipping_address: "",
    shipping_city: "",
    shipping_state: "",
    shipping_zip: "",
    shipping_country: "US",
    card_number: "",
    card_expiry: "",
    card_cvc: "",
  });

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-serif font-bold text-coffee-900 mb-3">
          No Items to Checkout
        </h1>
        <p className="text-coffee-600 mb-8">
          Add some coffee to your cart first.
        </p>
        <Link to="/" className="btn-primary inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Browse Coffee
        </Link>
      </div>
    );
  }

  function handleChange(e) {
    const { name, value } = e.target;

    if (name === "card_number") {
      const cleaned = value.replace(/\D/g, "").slice(0, 16);
      const formatted = cleaned.replace(/(\d{4})(?=\d)/g, "$1 ");
      setForm((prev) => ({ ...prev, [name]: formatted }));
      return;
    }

    if (name === "card_expiry") {
      const cleaned = value.replace(/\D/g, "").slice(0, 4);
      const formatted = cleaned.length > 2 ? `${cleaned.slice(0, 2)}/${cleaned.slice(2)}` : cleaned;
      setForm((prev) => ({ ...prev, [name]: formatted }));
      return;
    }

    if (name === "card_cvc") {
      const cleaned = value.replace(/\D/g, "").slice(0, 4);
      setForm((prev) => ({ ...prev, [name]: cleaned }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      // Step 1: Create payment intent
      const paymentRes = await fetch("/api/payment/create-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
          })),
        }),
      });

      const paymentData = await paymentRes.json();
      if (!paymentRes.ok) throw new Error(paymentData.error);

      // Step 2: In demo mode, confirm the payment
      if (paymentData.demoMode) {
        await fetch("/api/payment/confirm-demo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ paymentIntentId: paymentData.paymentIntentId }),
        });
      }

      // Step 3: Create the order
      const orderRes = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: form.customer_name,
          customer_email: form.customer_email,
          customer_phone: form.customer_phone,
          shipping_address: form.shipping_address,
          shipping_city: form.shipping_city,
          shipping_state: form.shipping_state,
          shipping_zip: form.shipping_zip,
          shipping_country: form.shipping_country,
          items: items.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
          })),
          payment_intent_id: paymentData.paymentIntentId,
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) throw new Error(orderData.error);

      clearCart();
      toast.success("Order placed successfully!");
      navigate(`/confirmation/${orderData.orderId}`);
    } catch (err) {
      toast.error(err.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <Link
        to="/cart"
        className="inline-flex items-center gap-2 text-coffee-600 hover:text-coffee-800 transition-colors mb-8 font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Cart
      </Link>

      <h1 className="text-3xl font-serif font-bold text-coffee-900 mb-8">
        Checkout
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Contact Information */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h2 className="font-serif font-semibold text-xl text-coffee-900 mb-4">
                Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="customer_name"
                    value={form.customer_name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="customer_email"
                    value={form.customer_email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="input-field"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-coffee-700 mb-1">
                    Phone (optional)
                  </label>
                  <input
                    type="tel"
                    name="customer_phone"
                    value={form.customer_phone}
                    onChange={handleChange}
                    placeholder="(555) 123-4567"
                    className="input-field"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h2 className="font-serif font-semibold text-xl text-coffee-900 mb-4">
                Shipping Address
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-coffee-700 mb-1">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    name="shipping_address"
                    value={form.shipping_address}
                    onChange={handleChange}
                    required
                    placeholder="123 Coffee Lane"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    name="shipping_city"
                    value={form.shipping_city}
                    onChange={handleChange}
                    required
                    placeholder="Portland"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    name="shipping_state"
                    value={form.shipping_state}
                    onChange={handleChange}
                    placeholder="Oregon"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">
                    ZIP Code *
                  </label>
                  <input
                    type="text"
                    name="shipping_zip"
                    value={form.shipping_zip}
                    onChange={handleChange}
                    required
                    placeholder="97201"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">
                    Country
                  </label>
                  <select
                    name="shipping_country"
                    value={form.shipping_country}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="UK">United Kingdom</option>
                    <option value="AU">Australia</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Payment Details */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex items-center gap-2 mb-4">
                <CreditCard className="w-5 h-5 text-coffee-700" />
                <h2 className="font-serif font-semibold text-xl text-coffee-900">
                  Payment Details
                </h2>
              </div>
              <div className="bg-coffee-50 border border-coffee-200 rounded-xl p-4 mb-4">
                <p className="text-sm text-coffee-700 flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  <strong>Demo Mode:</strong> No real payment will be processed.
                  Use any card details.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-coffee-700 mb-1">
                    Card Number *
                  </label>
                  <input
                    type="text"
                    name="card_number"
                    value={form.card_number}
                    onChange={handleChange}
                    required
                    placeholder="4242 4242 4242 4242"
                    className="input-field font-mono"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">
                    Expiry Date *
                  </label>
                  <input
                    type="text"
                    name="card_expiry"
                    value={form.card_expiry}
                    onChange={handleChange}
                    required
                    placeholder="MM/YY"
                    className="input-field font-mono"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">
                    CVC *
                  </label>
                  <input
                    type="text"
                    name="card_cvc"
                    value={form.card_cvc}
                    onChange={handleChange}
                    required
                    placeholder="123"
                    className="input-field font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <OrderSummary />
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 text-lg"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Lock className="w-5 h-5" />
                  Place Order
                </>
              )}
            </button>
            <p className="text-xs text-coffee-500 text-center">
              Your information is secure and encrypted.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}

export default CheckoutPage;
