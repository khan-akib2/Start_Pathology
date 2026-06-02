import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const dbPath = path.join(process.cwd(), "data", "submissions.json");
    let submissions = [];
    
    try {
      const fileData = await fs.readFile(dbPath, "utf8");
      submissions = JSON.parse(fileData);
    } catch (error) {
      console.warn("Could not read submissions file, returning empty array", error);
    }

    return NextResponse.json(submissions);
  } catch (error) {
    console.error("Failed to fetch submissions:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
