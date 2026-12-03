import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const rooms = [
  {
    id: "clkjh8cep0000u2ik9wugy6y6",
    name: "Conference Room",
    capacity: 12,
    interval: 60,
    openingTime: 8,
    closingTime: 18,
    description: "Executive meeting room with 4K display, whiteboard, and video conferencing.",
  },
  {
    id: "clkjh8ceq0001u2ikbwl60ifx",
    name: "Phone Booth A",
    capacity: 1,
    interval: 30,
    openingTime: 8,
    closingTime: 18,
    description: "Sound-insulated acoustic pod for private calls and video meetings.",
  },
  {
    id: "clkjh8cer0002u2ikk6cavipf",
    name: "Phone Booth B",
    capacity: 1,
    interval: 30,
    openingTime: 8,
    closingTime: 18,
    description: "Sound-insulated acoustic pod for private calls and focused sessions.",
  },
];

async function main() {
  for (const room of rooms) {
    await prisma.room.upsert({
      where: { id: room.id },
      update: room,
      create: room,
    });
  }
  console.log("Seeded rooms successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
