import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "Express Assignment",
  password: "timeza30",
  port: 5432,
});

export default pool;
