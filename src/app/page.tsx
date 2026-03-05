import Image from "next/image";

export default function Home() {
  const products = [
    {
      name: "Ethiopian Yirgacheffe",
      desc: "Bright, fruity notes with floral aroma",
      price: "$18.99",
      img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=300&fit=crop"
    },
    {
      name: "Colombian Supremo",
      desc: "Rich, nutty with caramel finish",
      price: "$16.99",
      img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=300&fit=crop"
    },
    {
      name: "Sumatra Dark Roast",
      desc: "Bold, earthy with chocolate undertones",
      price: "$17.99",
      img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop"
    }
  ];

  const testimonials = [
    { quote: "The best coffee I've ever had. The Ethiopian Yirgacheffe is incredible!", author: "Sarah M." },
    { quote: "Finally, a brand that cares about quality and sustainability. I'm a customer for life.", author: "James K." },
    { quote: "Freshly roasted, delivered to my door. The Colombian Supremo is perfection.", author: "Emily R." }
  ];

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1920&h=1080&fit=crop"
            alt="Coffee hero"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-[#2C1810]/70" />
        </div>
        <div className="relative z-10 text-center text-[#F5F0E8] max-w-4xl px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Exceptional Coffee,<br />Every Cup</h1>
          <p className="text-xl md:text-2xl opacity-90 mb-8">Hand-roasted premium beans from the world&apos;s finest origins. Sourced ethically, roasted with passion.</p>
          <a href="#products" className="inline-block px-10 py-4 bg-[#8B6914] text-white font-bold rounded-full hover:bg-[#A67C00] transition-transform hover:-translate-y-1">
            Shop Now
          </a>
        </div>
      </section>

      {/* About */}
      <section className="py-20 px-6 bg-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-[#2C1810] mb-4">Our Story</h2>
          <p className="text-[#4A3728] text-lg mb-8">
            Founded in 2015, Artisan Brew is dedicated to bringing you the finest coffee experience. 
            We partner directly with farmers, ensuring fair trade and sustainable practices while 
            roasting in small batches to preserve flavor.
          </p>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-20 px-6 bg-[#F5F0E8]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-[#2C1810] mb-12">Featured Coffees</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="relative h-48">
                  <Image src={product.img} alt={product.name} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[#2C1810] mb-2">{product.name}</h3>
                  <p className="text-[#4A3728] mb-4">{product.desc}</p>
                  <div className="text-[#8B6914] font-bold text-xl">{product.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-6 bg-[#2C1810] text-[#F5F0E8]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">What Our Customers Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white/10 p-8 rounded-2xl">
                <p className="italic mb-4">&ldquo;{t.quote}&rdquo;</p>
                <cite className="text-[#8B6914]">— {t.author}</cite>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-12 px-6 bg-[#4A3728] text-[#F5F0E8] text-center">
        <p>&copy; 2026 Artisan Brew. All rights reserved.</p>
        <p className="mt-2">Questions? Email us at <a href="mailto:hello@artisanbrew.com" className="text-[#8B6914]">hello@artisanbrew.com</a></p>
      </footer>
    </main>
  );
}
