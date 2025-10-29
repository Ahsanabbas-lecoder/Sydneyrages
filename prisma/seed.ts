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
      price: 45.99,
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
      price: 32.50,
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
      price: 28.75,
      categoryId: shoesCategory.id,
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
