import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/models/User";
import { Item } from "@/models/Item";
import { Event } from "@/models/Event";

async function main() {
  await connectToDatabase();
  await User.deleteMany({});
  await Item.deleteMany({});
  await Event.deleteMany({});

  const passwordHash = await bcrypt.hash(process.env.SEED_ADMIN_PASSWORD || "admin123", 10);
  await User.create({ email: "admin@railway.in", passwordHash, role: "ADMIN" });
  await User.create({ email: "staff@railway.in", passwordHash, role: "STAFF" });

  const items = await Item.insertMany([
    { tagID: "RFID1001", itemType: "Bedsheet", coach: "B1", status: "In Train", lastSeen: new Date() },
    { tagID: "RFID1002", itemType: "Blanket", coach: "B2", status: "In Laundry" },
    { tagID: "RFID1003", itemType: "Pillow", coach: "S1", status: "In Train", lastSeen: new Date() },
  ]);

  console.log(`Seeded ${items.length} items and 2 users.`);
}

main().then(() => process.exit(0)).catch((e) => { console.error(e); process.exit(1); });


