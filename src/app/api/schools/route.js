import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { schoolSchema } from "@/validators/school_schema";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  secure: true,
});

export async function GET() {
  const [rows] = await pool.query("SELECT * FROM schools");
  return NextResponse.json({ schools: rows });
}

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get("image") || null;
    if (!file && !(file instanceof File)) throw new Error("no file found");

    const dataObject = Object.fromEntries(formData);
    const { image, ...textData } = dataObject;
    const { name, address, city, state, contact, emailId } =
      schoolSchema.parse(textData);

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const cloudinaryResponse = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: "school_images" }, (error, result) => {
          if (error) reject(error);
          else resolve(result);
        })
        .end(buffer);
    });

    const sql =
      "INSERT INTO schools (name, address, city, state, contact, image, email_id) values(?,?,?,?,?,?,?)";
    const values = [
      name,
      address,
      city,
      state,
      contact,
      cloudinaryResponse.secure_url,
      emailId,
    ];
    await pool.execute(sql, values);

    return NextResponse.json({ message: "School created" });
  } catch (err) {
    console.log(err?.message || "error");
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
