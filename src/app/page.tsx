import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const featuredProducts = [
    {
      id: 1,
      name: "Vintage Denim Jacket",
      price: "PKR 1,500",
      originalPrice: "PKR 12,000",
      image: "/assets/Sydneyrages/IMG-20251009-WA0001.jpg",
      category: "Jackets"
    },
    {
      id: 2,
      name: "Designer T-Shirt",
      price: "PKR 1,500",
      originalPrice: "PKR 6,000",
      image: "/assets/Sydneyrages/IMG-20251009-WA0002.jpg",
      category: "T-Shirts"
    },
    {
      id: 3,
      name: "Leather Boots",
      price: "PKR 1,500",
      originalPrice: "PKR 20,000",
      image: "/assets/Sydneyrages/IMG-20251009-WA0003.jpg",
      category: "Shoes"
    },
    {
      id: 4,
      name: "Wool Sweater",
      price: "PKR 1,500",
      originalPrice: "PKR 9,000",
      image: "/assets/Sydneyrages/IMG-20251009-WA0004.jpg",
      category: "Sweaters"
    },
    {
      id: 5,
      name: "Classic Leather Belt",
      price: "PKR 1,500",
      originalPrice: "PKR 4,500",
      image: "/assets/Sydneyrages/IMG-20251009-WA0005.jpg",
      category: "Accessories"
    },
    {
      id: 6,
      name: "Vintage Sunglasses",
      price: "PKR 1,500",
      originalPrice: "PKR 5,500",
      image: "/assets/Sydneyrages/IMG-20251009-WA0006.jpg",
      category: "Accessories"
    },
    {
      id: 7,
      name: "Cotton Hoodie",
      price: "PKR 1,500",
      originalPrice: "PKR 8,000",
      image: "/assets/Sydneyrages/IMG-20251009-WA0007.jpg",
      category: "Hoodies"
    },
    {
      id: 8,
      name: "Slim Fit Jeans",
      price: "PKR 1,500",
      originalPrice: "PKR 10,500",
      image: "/assets/Sydneyrages/IMG-20251009-WA0008.jpg",
      category: "Jeans"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Second-Hand Fashion,<br />
              <span className="text-blue-400">First-Class Style</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              Discover unique pieces at unbeatable prices. Sustainable fashion for the conscious shopper.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full transition duration-300"
              >
                Shop Now
              </Link>
              <Link
                href="/categories"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold py-3 px-8 rounded-full transition duration-300"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Items
            </h2>
            <p className="text-lg text-gray-600">
              Handpicked pieces from our latest collection
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
                <div className="relative h-64 bg-gray-200">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                    SALE
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">{product.category}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-gray-900">{product.price}</span>
                      <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
                    </div>
                    <Link
                      href={`/products/${product.id}`}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition duration-300"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/products"
              className="bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-8 rounded-full transition duration-300"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Join the Sustainable Fashion Movement
          </h2>
          <p className="text-xl mb-8">
            Save money, save the planet. Shop second-hand today.
          </p>
          <Link
            href="/auth"
            className="bg-white text-blue-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-full transition duration-300"
          >
            Create Account
          </Link>
        </div>
      </section>
    </div>
  );
}
