import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create categories
  const clothingCategory = await prisma.category.upsert({
    where: { name: 'Clothing' },
    update: {},
    create: {
      name: 'Clothing',
      description: 'Second-hand clothing items',
    },
  });

  const accessoriesCategory = await prisma.category.upsert({
    where: { name: 'Accessories' },
    update: {},
    create: {
      name: 'Accessories',
      description: 'Second-hand accessories',
    },
  });

  const shoesCategory = await prisma.category.upsert({
    where: { name: 'Shoes' },
    update: {},
    create: {
      name: 'Shoes',
      description: 'Second-hand shoes and footwear',
    },
  });

  // Create sample products
  await prisma.product.upsert({
    where: { id: 'sample-product-1' },
    update: {},
    create: {
      id: 'sample-product-1',
      name: 'Vintage Denim Jacket',
      description: 'Classic blue denim jacket in excellent condition. Perfect for layering.',
      price: 15.00,
      imageUrl: '/assets/Sydneyrages/IMG-20251009-WA0001.jpg',
      categoryId: clothingCategory.id,
    },
  });

  await prisma.product.upsert({
    where: { id: 'sample-product-2' },
    update: {},
    create: {
      id: 'sample-product-2',
      name: 'Leather Crossbody Bag',
      description: 'Genuine leather crossbody bag with adjustable strap. Minimal wear.',
      price: 15.00,
      imageUrl: '/assets/Sydneyrages/IMG-20251009-WA0002.jpg',
      categoryId: accessoriesCategory.id,
    },
  });

  await prisma.product.upsert({
    where: { id: 'sample-product-3' },
    update: {},
    create: {
      id: 'sample-product-3',
      name: 'Running Sneakers',
      description: 'Comfortable running sneakers, size 8. Great for casual wear.',
      price: 15.00,
      imageUrl: '/assets/Sydneyrages/IMG-20251009-WA0003.jpg',
      categoryId: shoesCategory.id,
    },
  });

  await prisma.product.upsert({
    where: { id: 'sample-product-4' },
    update: {},
    create: {
      id: 'sample-product-4',
      name: 'Designer T-Shirt',
      description: 'High-quality cotton t-shirt with designer print.',
      price: 15.00,
      imageUrl: '/assets/Sydneyrages/IMG-20251009-WA0004.jpg',
      categoryId: clothingCategory.id,
    },
  });

  await prisma.product.upsert({
    where: { id: 'sample-product-5' },
    update: {},
    create: {
      id: 'sample-product-5',
      name: 'Classic Leather Belt',
      description: 'Genuine leather belt in excellent condition.',
      price: 15.00,
      imageUrl: '/assets/Sydneyrages/IMG-20251009-WA0005.jpg',
      categoryId: accessoriesCategory.id,
    },
  });

  await prisma.product.upsert({
    where: { id: 'sample-product-6' },
    update: {},
    create: {
      id: 'sample-product-6',
      name: 'Vintage Sunglasses',
      description: 'Retro style sunglasses with UV protection.',
      price: 15.00,
      imageUrl: '/assets/Sydneyrages/IMG-20251009-WA0006.jpg',
      categoryId: accessoriesCategory.id,
    },
  });

  console.log('Database seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
