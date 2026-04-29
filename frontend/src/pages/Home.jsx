import { useState, useEffect } from "react";
import { Search, Filter, Coffee, Leaf, Globe } from "lucide-react";
import ProductCard from "../components/ProductCard";
import Hero from "../components/Hero";

const API_BASE = "/api";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [roastLevel, setRoastLevel] = useState("All");

  const categories = ["All", "Single Origin", "Blend", "Decaf"];
  const roastLevels = ["All", "Light", "Light-Medium", "Medium", "Medium-Dark", "Dark"];

  useEffect(() => {
    fetchProducts();
  }, [category, roastLevel]);

  async function fetchProducts() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (category !== "All") params.set("category", category);
      if (roastLevel !== "All") params.set("roast_level", roastLevel);
      if (search) params.set("search", search);

      const res = await fetch(`${API_BASE}/products?${params}`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    } finally {
      setLoading(false);
    }
  }

  function handleSearch(e) {
    e.preventDefault();
    fetchProducts();
  }

  return (
    <div>
      <Hero />

      {/* Products Section */}
      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-coffee-900 mb-3">
            Our Coffee Collection
          </h2>
          <p className="text-coffee-600 max-w-2xl mx-auto">
            Explore our carefully curated selection of premium coffee beans from
            around the world.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <form onSubmit={handleSearch} className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-coffee-400" />
                <input
                  type="text"
                  placeholder="Search coffees..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && fetchProducts()}
                  className="input-field pl-10"
                />
              </div>
            </form>

            {/* Category filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    category === cat
                      ? "bg-coffee-800 text-white shadow-md"
                      : "bg-coffee-100 text-coffee-700 hover:bg-coffee-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Roast filter */}
            <select
              value={roastLevel}
              onChange={(e) => setRoastLevel(e.target.value)}
              className="input-field max-w-[200px]"
            >
              {roastLevels.map((level) => (
                <option key={level} value={level}>
                  {level === "All" ? "All Roasts" : `${level} Roast`}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-56 bg-coffee-200" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-coffee-200 rounded w-3/4" />
                  <div className="h-4 bg-coffee-100 rounded" />
                  <div className="h-4 bg-coffee-100 rounded w-5/6" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16">
            <Coffee className="w-16 h-16 text-coffee-300 mx-auto mb-4" />
            <h3 className="text-xl font-serif text-coffee-700 mb-2">
              No coffees found
            </h3>
            <p className="text-coffee-500">
              Try adjusting your filters or search terms.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* About Section */}
      <section id="about" className="bg-coffee-900 text-coffee-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-3">
              Why Bean & Brew?
            </h2>
            <p className="text-coffee-300 max-w-2xl mx-auto">
              We're passionate about bringing you the finest coffee experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-coffee-800 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-coffee-400" />
              </div>
              <h3 className="font-serif font-semibold text-white text-lg mb-2">
                Ethically Sourced
              </h3>
              <p className="text-coffee-300 text-sm">
                Direct trade relationships with farmers in the world's premier
                coffee regions ensure quality and fair prices.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-coffee-800 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Coffee className="w-8 h-8 text-coffee-400" />
              </div>
              <h3 className="font-serif font-semibold text-white text-lg mb-2">
                Small-Batch Roasted
              </h3>
              <p className="text-coffee-300 text-sm">
                Every batch is carefully roasted to bring out the unique flavor
                profile of each origin.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-coffee-800 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-coffee-400" />
              </div>
              <h3 className="font-serif font-semibold text-white text-lg mb-2">
                Fresh Delivery
              </h3>
              <p className="text-coffee-300 text-sm">
                Roasted and shipped within 48 hours so you get the freshest
                coffee possible at your doorstep.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
