const prisma = require('../src/lib/db');

async function main() {
  const user = await prisma.user.upsert({
    where: { email: 'demo@kalvium.dev' },
    update: {},
    create: { name: 'Demo User', email: 'demo@kalvium.dev' },
  });

  await prisma.product.upsert({
    where: { id: 1 },
    update: {},
    create: { name: 'Mechanical Keyboard', price: 89.99, stock: 10 },
  });

  await prisma.product.upsert({
    where: { id: 2 },
    update: {},
    create: { name: 'Wireless Mouse', price: 29.99, stock: 25 },
  });

  console.log('Seed complete for user id:', user.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
