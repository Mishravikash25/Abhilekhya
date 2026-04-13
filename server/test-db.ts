import { prisma } from './db';

async function main() {
  console.log('Testing MongoDB Connection...');
  
  // Create user
  const user = await prisma.user.create({
    data: {
      name: 'Test Setup User',
      email: `test_${Date.now()}@example.com`,
      password: 'hashed_password',
      role: 'SELLER'
    }
  });
  console.log('Created User:', user.id);

  // Create product
  const product = await prisma.product.create({
    data: {
      title: 'MongoDB Test Product',
      description: 'Testing Prisma MongoDB setup',
      price: 10.99,
      category: 'TEST',
      format: 'PDF',
      sellerId: user.id
    }
  });
  console.log('Created Product:', product.id);

  // Fetch user with products
  const userWithProducts = await prisma.user.findUnique({
    where: { id: user.id },
    include: { products: true }
  });
  console.log('Fetched User with Products:', userWithProducts?.products.length);

  // Clean up
  await prisma.product.delete({ where: { id: product.id } });
  await prisma.user.delete({ where: { id: user.id } });
  console.log('Cleaned up test data.');
}

main().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
