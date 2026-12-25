import { NextRequest, NextResponse } from "next/server";
import { COOKIE_NAME, readSessionToken } from "../../../../../lib/kairo-session";
import { neon } from "@neondatabase/serverless";
export const runtime = "nodejs";
export async function POST(request:NextRequest) {
  const session=readSessionToken(request.cookies.get(COOKIE_NAME)?.value);
  if(!session) return NextResponse.json({error:"Sign in required."},{status:401});
  try {
    const body=await request.json() as {title?:string;description?:string;category?:string};
    const subject=body.title?.trim(), message=body.description?.trim(), category=body.category?.trim()||"general";
    if(!subject||!message||subject.length>120||message.length>5000) return NextResponse.json({error:"Add a subject and message (up to 5,000 characters)."},{status:400});
    if(!process.env.DATABASE_URL) throw new Error("DATABASE_URL is missing.");
    const sql=neon(process.env.DATABASE_URL);
    await sql`INSERT INTO users (discord_id,username,display_name,avatar_url) VALUES (${session.id},${session.username},${session.globalName||session.username},${session.avatar}) ON CONFLICT (discord_id) DO UPDATE SET username=EXCLUDED.username,display_name=EXCLUDED.display_name,avatar_url=EXCLUDED.avatar_url,updated_at=NOW()`;
    const created=await sql`INSERT INTO tickets (customer_id,subject,category) VALUES (${session.id},${subject},${category}) RETURNING id,ticket_number`;
    await sql`INSERT INTO conversations (ticket_id,author_id,body) VALUES (${created[0].id},${session.id},${message})`;
    await sql`INSERT INTO activity_log (actor_id,action,target_type,target_id) VALUES (${session.id},'ticket_created','ticket',${created[0].id})`;
    return NextResponse.json({success:true,ticket:created[0]},{status:201});
  } catch(error) { console.error("Kairo ticket creation:",error); return NextResponse.json({error:"Couldn't create your ticket. Check the Neon database setup."},{status:503}); }
}
