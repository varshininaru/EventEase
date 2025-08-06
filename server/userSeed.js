import connectToDatabase from './db/db.js';
import User from './models/User.js';
import bcrypt from 'bcrypt';

const userRegister = async () => {
  await connectToDatabase(); // Await the DB connection

  try {
    const hashPassword = await bcrypt.hash("admin", 10);

    const existing = await User.findOne({ regNo: "CS100" });
    if (!existing) {
      const newUser = new User({
        name: "Admin",
        regNo: "CS100",
        password: hashPassword,
        role: "admin"
      });

      await newUser.save();
      console.log("✅ User saved to DB");
    } else {
      console.log("⚠️ User already exists");
    }

  } catch (error) {
    console.log("❌ Error during user registration:", error);
  }
};

userRegister();
