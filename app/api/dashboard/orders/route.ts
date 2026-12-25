import { NextRequest, NextResponse } from "next/server";
import { COOKIE_NAME, readSessionToken } from "../../../../../lib/kairo-session";
import { neon } from "@neondatabase/serverless";
export const runtime = "nodejs";
export async function POST(request:NextRequest) {
  const session=readSessionToken(request.cookies.get(COOKIE_NAME)?.value);
  if(!session) return NextResponse.json({error:"Sign in required."},{status:401});
  try {
    const body=await request.json() as {title?:string;service?:string;description?:string;referenceUrl?:string};
    const title=body.title?.trim(), description=body.description?.trim(), service=body.service?.trim()||"Other", reference=body.referenceUrl?.trim()||null;
    if(!title||!description||title.length>120||description.length>5000) return NextResponse.json({error:"Add a title and project description (up to 5,000 characters)."},{status:400});
    if(!process.env.DATABASE_URL) throw new Error("DATABASE_URL is missing.");
    const sql=neon(process.env.DATABASE_URL);
    const rows=await sql`INSERT INTO users (discord_id,username,display_name,avatar_url) VALUES (${session.id},${session.username},${session.globalName||session.username},${session.avatar}) ON CONFLICT (discord_id) DO UPDATE SET username=EXCLUDED.username,display_name=EXCLUDED.display_name,avatar_url=EXCLUDED.avatar_url,updated_at=NOW() RETURNING discord_id`;
    const created=await sql`INSERT INTO orders (customer_id,title,service,description,reference_url) VALUES (${session.id},${title},${service},${description},${reference}) RETURNING id,order_number`;
    await sql`INSERT INTO activity_log (actor_id,action,target_type,target_id) VALUES (${session.id},'order_created','order',${created[0].id})`;
    return NextResponse.json({success:true,order:created[0]},{status:201});
  } catch(error) { console.error("Kairo order creation:",error); return NextResponse.json({error:"Couldn't create your order. Check the Neon database setup."},{status:503}); }
}
