import { ArrowDown } from "lucide-react";

function Hero() {
  return (
    <section className="relative bg-coffee-950 text-white overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1600&h=800&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-coffee-950/60 via-coffee-950/40 to-coffee-950" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 md:py-36">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
            Freshly Roasted
            <span className="block text-coffee-400">Premium Coffee</span>
          </h1>
          <p className="text-lg md:text-xl text-coffee-200 mb-8 leading-relaxed">
            From the world's finest growing regions to your cup. Hand-selected,
            small-batch roasted, and delivered fresh to your door.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#products" className="btn-primary text-lg">
              Shop Now
            </a>
            <a href="#about" className="btn-outline border-coffee-400 text-coffee-200 hover:bg-coffee-400 hover:text-coffee-950">
              Our Story
            </a>
          </div>
        </div>
      </div>

      <div className="relative flex justify-center pb-8">
        <a href="#products" className="animate-bounce">
          <ArrowDown className="w-6 h-6 text-coffee-400" />
        </a>
      </div>
    </section>
  );
}

export default Hero;
