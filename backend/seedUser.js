import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

async function main() {
  await mongoose.connect(process.env.MONGO_URI);

  const users = [
    { email: "coordenador@email.com", password: "123456", role: "coordenador" },
    { email: "professor@email.com", password: "123456", role: "professor" }
  ];

  for (const u of users) {
    const exists = await User.findOne({ email: u.email });
    if (!exists) {
      const hashed = await bcrypt.hash(u.password, 10);
      await new User({ email: u.email, password: hashed, role: u.role }).save();
      console.log(`Usuário ${u.role} criado`);
    }
  }

  mongoose.disconnect();
}

main();
