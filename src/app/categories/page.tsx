import { prisma } from '@/lib/prisma';
import Link from 'next/link';

async function getCategories() {
  const categories = await prisma.category.findMany({
    include: {
      _count: {
        select: { products: true },
      },
    },
  });
  return categories;
}

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Categories</h1>

      {categories.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No categories available yet.</p>
          <p className="text-gray-400 mt-2">Categories will be added soon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.id}`}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow block"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{category.name}</h3>
              {category.description && (
                <p className="text-gray-700 mb-4">{category.description}</p>
              )}
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">
                  {category._count.products} {category._count.products === 1 ? 'product' : 'products'}
                </span>
                <span className="text-blue-600 hover:text-blue-800 font-medium">View Products →</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
