import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config(); // ✅ load env FIRST

export const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_KEY!
);
