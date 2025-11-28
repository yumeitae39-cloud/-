import { db } from "./server/db.js";
import { users } from "./shared/schema.js";
import { eq } from "drizzle-orm";

async function updateUserRole() {
  try {
    // Get current users
    const allUsers = await db.select().from(users);
    console.log("Current users:", allUsers.map(u => ({ id: u.id, username: u.username, role: u.role })));
    
    // Update user with id=1 to admin (this should be "M")
    const updated = await db.update(users)
      .set({ role: "admin" })
      .where(eq(users.id, 1))
      .returning();
    
    console.log("✅ User updated:", updated[0]);
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

updateUserRole();
