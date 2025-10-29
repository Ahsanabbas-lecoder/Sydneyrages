import Image from 'next/image';

// Static product data from assets
const products = [
  {
    id: '1',
    name: 'dress-01',
    description: 'Classic blue denim jacket in excellent condition. Perfect for layering.',
    price: 1500,
    imageUrl: '/assets/Sydneyrages/IMG-20251009-WA0001.jpg',
    category: 'Clothing'
  },
  {
    id: '2',
    name: 'dress-02',
    description: 'Genuine leather crossbody bag with adjustable strap. Minimal wear.',
    price: 1500,
    imageUrl: '/assets/Sydneyrages/IMG-20251009-WA0002.jpg',
    category: 'Accessories'
  },
  {
    id: '3',
    name: 'dress-03',
    description: 'Comfortable running sneakers, size 8. Great for casual wear.',
    price: 1500,
    imageUrl: '/assets/Sydneyrages/IMG-20251009-WA0003.jpg',
    category: 'Shoes'
  },
  {
    id: '4',
    name: 'dress-04',
    description: 'High-quality cotton t-shirt with designer print.',
    price: 1500,
    imageUrl: '/assets/Sydneyrages/IMG-20251009-WA0004.jpg',
    category: 'Clothing'
  },
  {
    id: '5',
    name: 'dress-05',
    description: 'Genuine leather belt in excellent condition.',
    price: 1500,
    imageUrl: '/assets/Sydneyrages/IMG-20251009-WA0005.jpg',
    category: 'Accessories'
  },
  {
    id: '6',
    name: 'dress-06',
    description: 'Retro style sunglasses with UV protection.',
    price: 1500,
    imageUrl: '/assets/Sydneyrages/IMG-20251009-WA0006.jpg',
    category: 'Accessories'
  },
  {
    id: '7',
    name: 'dress-07',
    description: 'Comfortable cotton hoodie, perfect for everyday wear.',
    price: 1200,
    imageUrl: '/assets/Sydneyrages/IMG-20251009-WA0007.jpg',
    category: 'Clothing'
  },
  {
    id: '8',
    name: 'dress-08',
    description: 'Warm wool scarf in neutral colors.',
    price: 800,
    imageUrl: '/assets/Sydneyrages/IMG-20251009-WA0008.jpg',
    category: 'Accessories'
  },
  {
    id: '9',
    name: 'dress-09',
    description: 'Classic canvas sneakers, size 9.',
    price: 1000,
    imageUrl: '/assets/Sydneyrages/IMG-20251009-WA0009.jpg',
    category: 'Shoes'
  }
];

export default function ProductsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Products</h1>

      {products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products available yet.</p>
          <p className="text-gray-400 mt-2">Check back soon for new arrivals!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-64 bg-gray-200">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{product.category}</p>
                {product.description && (
                  <p className="text-gray-700 text-sm mb-4 line-clamp-2">{product.description}</p>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-gray-900">PKR {product.price.toLocaleString()}</span>
                  <a href={`/products/${product.id}`} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                    View Details
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
