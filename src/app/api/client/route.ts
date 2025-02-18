import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const dbPath = path.join(process.cwd(), "public", "db.json");

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const dbData = await fs.readFile(dbPath, "utf-8");
    const parsedData = JSON.parse(dbData);

    parsedData.data = body;

    await fs.writeFile(dbPath, JSON.stringify(parsedData, null, 2));

    return NextResponse.json({
      success: true,
      data: body,
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      data: error.message,
    });
  }
}
