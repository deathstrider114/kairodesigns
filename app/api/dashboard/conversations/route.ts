import {NextRequest,NextResponse} from "next/server";
import {neon} from "@neondatabase/serverless";
import {COOKIE_NAME,readSessionToken} from "../../../../lib/kairo-session";
export const runtime="nodejs";
export async function POST(request:NextRequest){
 const session=readSessionToken(request.cookies.get(COOKIE_NAME)?.value);
 if(!session)return NextResponse.json({error:"Sign in required."},{status:401});
 try{
  const body=await request.json() as {type?:"order"|"ticket";id?:string;message?:string};
  const {type,id}=body;const message=body.message?.trim();
  if(!id||!message||message.length>5000||!["order","ticket"].includes(type||""))return NextResponse.json({error:"Write a message before sending."},{status:400});
  if(!process.env.DATABASE_URL)throw new Error("DATABASE_URL missing");
  const sql=neon(process.env.DATABASE_URL);
  await sql`INSERT INTO users(discord_id,username,display_name,avatar_url) VALUES(${session.id},${session.username},${session.globalName||session.username},${session.avatar}) ON CONFLICT(discord_id) DO UPDATE SET username=EXCLUDED.username,display_name=EXCLUDED.display_name,avatar_url=EXCLUDED.avatar_url,updated_at=NOW()`;
  const target=type==="ticket"?(await sql`SELECT id FROM tickets WHERE id=${id} AND customer_id=${session.id} LIMIT 1`)[0]:(await sql`SELECT id FROM orders WHERE id=${id} AND customer_id=${session.id} LIMIT 1`)[0];
  if(!target)return NextResponse.json({error:"Conversation not found."},{status:404});
  if(type==="ticket"){await sql`INSERT INTO conversations(ticket_id,author_id,body) VALUES(${id},${session.id},${message})`;await sql`UPDATE tickets SET status='open',updated_at=NOW() WHERE id=${id} AND status IN ('waiting','resolved')`;}
  else {await sql`INSERT INTO conversations(order_id,author_id,body) VALUES(${id},${session.id},${message})`;await sql`UPDATE orders SET updated_at=NOW() WHERE id=${id}`;}
  await sql`INSERT INTO activity_log(actor_id,action,target_type,target_id) VALUES(${session.id},'customer_reply',${type},${id})`;
  return NextResponse.json({success:true},{status:201});
 }catch(error){console.error("Customer conversation reply:",error);return NextResponse.json({error:"Couldn't send your message."},{status:503});}
}