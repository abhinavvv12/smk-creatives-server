import express from "express";
import cors from "cors";
import { supabase } from "./supabase.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/api/packages", async (req, res) => {
  const { data, error } = await supabase
    .from("packages")
    .select("*")
    .eq("is_active", true);

  if (error) return res.status(500).json(error);
  res.json(data);
});

app.post("/api/enquiry", async (req, res) => {
  const { name, email, phone, package_id, message } = req.body;

  const { error } = await supabase.from("leads").insert([
    { name, email, phone, package_id, message }
  ]);

  if (error) return res.status(500).json(error);
  res.json({ success: true });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on http://0.0.0.0:${PORT}`);
});



