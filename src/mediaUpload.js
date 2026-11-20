import { createClient } from "@supabase/supabase-js";

const url = "https://ezjpcmvstguoeoiyuqlg.supabase.co";
const key =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV6anBjbXZzdGd1b2VvaXl1cWxnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUwMDM1NDUsImV4cCI6MjExMDU3OTU0NX0.r_06dDQ-nUZT68ZRZHQUKOkqgSf6q4z89_YRYmOhpHc";

const supabase = createClient(url, key);

export default function uploadFile(file) {
  return new Promise((resolve, reject) => {
    const timeStamp = Date.now();
    const fileName = timeStamp + "_" + file.name;
    supabase.storage
      .from("images")
      .upload(fileName, file, {
        cacheControl: "3600",
        upsert: false,
      })
      .then(() => {
        const publicUrl = supabase.storage.from("images").getPublicUrl(fileName)
          .data.publicUrl;
        resolve(publicUrl);
      })
      .catch((error) => {
        reject(error);
      });
  });
}
