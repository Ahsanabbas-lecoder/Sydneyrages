import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface ProductPageProps {
  params: {
    id: string;
  };
}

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

function getProduct(id: string) {
  return products.find(product => product.id === id);
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const product = getProduct(params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Link
          href="/products"
          className="text-blue-600 hover:text-blue-800 flex items-center"
        >
          ← Back to Products
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="relative h-96 lg:h-[500px] bg-gray-200 rounded-lg overflow-hidden">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              priority
              unoptimized
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <Image
                src="/placeholder-shirt.jpg"
                alt="Placeholder"
                width={300}
                height={300}
                className="object-contain"
              />
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <p className="text-lg text-gray-600 mb-4">{product.category}</p>
            <p className="text-3xl font-bold text-gray-900 mb-6">
              PKR {(product.price * 100).toLocaleString()}
            </p>
          </div>

          {product.description && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Description</h2>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>
          )}

          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Category:</span>
              <span className="text-sm font-medium text-gray-900">{product.category}</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Condition:</span>
              <span className="text-sm font-medium text-gray-900">Second-hand</span>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <button className="w-full bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors text-lg font-medium">
              Add to Cart - PKR {product.price.toLocaleString()}
            </button>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Why Choose Sydney Rages?</h3>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Carefully inspected second-hand clothing</li>
              <li>• Affordable prices with great quality</li>
              <li>• Sustainable fashion choices</li>
              <li>• Fast shipping across Pakistan</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">You Might Also Like</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* This would be populated with related products in a real implementation */}
          <div className="text-center py-8 text-gray-500">
            More products coming soon...
          </div>
        </div>
      </div>
    </div>
  );
}
