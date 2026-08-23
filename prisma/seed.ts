import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  const lead = await prisma.quoteLead.create({
    data: {
      name: 'John Doe',
      email: 'john.doe@example.com',
      mobile: '+91 98765 43210',
      address: 'B-12, Sector 5, Noida, UP',
      purpose: 'Need a premium B2B e-commerce website for manufacturing business with integration of WhatsApp chat and product catalog showcase.',
    },
  });
  console.log('Successfully created test lead:', lead);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
