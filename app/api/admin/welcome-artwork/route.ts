import { NextRequest, NextResponse } from "next/server";
import { sessionEmail } from "@/lib/admin-auth";
import { createHash } from "node:crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const OWNER = "TheList-2026";
const REPO = "The-List-V2";
const TEST_BRANCH = "feature-hotel-welcome-preview";
const MAX_BYTES = 4 * 1024 * 1024;

export async function POST(req: NextRequest) {
  // This route is deliberately unavailable on a production deployment.
  if (process.env.VERCEL_ENV !== "preview") {
    return NextResponse.json({ error: "Welcome artwork uploads are preview-only." }, { status: 403 });
  }
  if (!sessionEmail(req)) {
    return NextResponse.json({ error: "Admin sign-in required." }, { status: 401 });
  }
  const token = process.env.GITHUB_HOTELS_TOKEN;
  if (!token) {
    return NextResponse.json({ error: "GitHub test storage is not configured." }, { status: 503 });
  }
  try {
    const body = await req.json() as { image?: unknown };
    if (typeof body.image !== "string") {
      return NextResponse.json({ error: "Missing artwork." }, { status: 400 });
    }
    const m = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(body.image);
    if (!m) return NextResponse.json({ error: "Use a JPG, PNG, or WebP image." }, { status: 400 });
    const bytes = Buffer.from(m[2], "base64");
    const type = m[1];
    const validSignature = type === "jpeg"
      ? bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
      : type === "png"
        ? bytes.length > 8 && bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))
        : bytes.length > 12 && bytes.toString("ascii",0,4) === "RIFF" && bytes.toString("ascii",8,12) === "WEBP";
    if (!validSignature || bytes.length < 100 || bytes.length > MAX_BYTES) {
      return NextResponse.json({ error: "Invalid image or file exceeds 4 MB." }, { status: 413 });
    }
    const hash = createHash("sha256").update(bytes).digest("hex");
    const ext = type === "jpeg" ? "jpg" : type;
    const path = `public/hotel-welcome-preview/${hash}.${ext}`;
    const endpoint = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${path}`;
    const headers = { Authorization: `Bearer ${token}`, Accept:"application/vnd.github+json", "X-GitHub-Api-Version":"2022-11-28" };
    const existing = await fetch(endpoint + "?ref=" + encodeURIComponent(TEST_BRANCH), {headers,cache:"no-store"});
    if (existing.status !== 404 && !existing.ok) throw new Error("GitHub read failed");
    if (existing.status === 404) {
      const up = await fetch(endpoint, {method:"PUT",headers:{...headers,"Content-Type":"application/json"},body:JSON.stringify({message:"Add isolated hotel welcome image",branch:TEST_BRANCH,content:m[2]})});
      if (!up.ok) throw new Error("GitHub upload failed");
    }
    return NextResponse.json({image:`https://raw.githubusercontent.com/${OWNER}/${REPO}/${TEST_BRANCH}/${path}`},{headers:{"Cache-Control":"no-store"}});
  } catch(e) {
    console.error("Preview welcome-artwork upload failed",e instanceof Error?e.message:"unknown");
    return NextResponse.json({error:"Could not save the test image. No existing artwork was changed."},{status:502});
  }
}
