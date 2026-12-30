import express from "express";
import pool from "./utils/db.mjs"

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/profiles", async (req, res) => {
    try {
      const result = await pool.query("SELECT name, age FROM profiles WHERE id = 1");
      res.status(200).json({
        data: result.rows[0],
      });
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ message: "เชื่อมต่อฐานข้อมูลไม่สำเร็จ" });
    }
  });

app.listen(PORT, () => {
  console.log(`Server กำลังรันอยู่ที่ http://localhost:${PORT}`);
});
