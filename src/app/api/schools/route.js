import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { schoolSchema } from "@/validators/school_schema";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { writeFile, mkdir } from "node:fs/promises";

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
    const filename = randomUUID() + path.extname(file.name);
    const uploadDir = path.join(process.cwd(), "public/schoolImages");
    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, filename), buffer);
    console.log(path.join(uploadDir, filename));

    const sql =
      "INSERT INTO schools (name, address, city, state, contact, image, email_id) values(?,?,?,?,?,?,?)";
    const values = [name, address, city, state, contact, filename, emailId];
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
