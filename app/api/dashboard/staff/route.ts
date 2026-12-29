import { NextRequest, NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";
import { COOKIE_NAME, readSessionToken } from "../../../../lib/kairo-session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const GUILD = "1577629240445116496";
const R = { support:"1577680761291538462", design:"1577677239707898009", packaging:"1577680835350503684", supervision:"1582505645729644734", management:"1577641680214040718", executives:"1577634063857221773" };
type Access = { support:boolean; design:boolean; packaging:boolean; oversight:boolean; elevated:boolean; staff:boolean };
async function auth(request:NextRequest) {
 const session=readSessionToken(request.cookies.get(COOKIE_NAME)?.value);
 if(!session) return {error:NextResponse.json({error:"Sign in required."},{status:401})} as const;
 const token=process.env.DISCORD_BOT_TOKEN;
 if(!token) return {error:NextResponse.json({error:"Kairo Operations bot is not configured."},{status:503})} as const;
 const response=await fetch(`https://discord.com/api/v10/guilds/${GUILD}/members/${session.id}`,{headers:{Authorization:`Bot ${token}`},cache:"no-store"});
 if(!response.ok) return {error:NextResponse.json({error:"Couldn't verify your Discord staff roles."},{status:403})} as const;
 const roles=(await response.json() as {roles:string[]}).roles;
 const has=(id:string)=>roles.includes(id);
 const elevated=has(R.management)||has(R.executives);
 const access:Access={support:has(R.support)||has(R.supervision)||elevated,design:has(R.design)||has(R.supervision)||elevated,packaging:has(R.packaging)||elevated,oversight:has(R.supervision)||elevated,elevated,staff:Object.values(R).some(has)};
 if(!access.staff) return {error:NextResponse.json({error:"Staff access required."},{status:403})} as const;
 if(!process.env.DATABASE_URL) return {error:NextResponse.json({error:"DATABASE_URL is not configured."},{status:503})} as const;
 return {session,access,sql:neon(process.env.DATABASE_URL)} as const;
}
export async function GET(request:NextRequest) {
 const a=await auth(request); if("error" in a)return a.error;
 try {
  const {sql,session,access}=a;
  const orders=access.elevated||access.oversight ? await sql`SELECT o.id,o.order_number AS number,o.title,o.description,o.service,o.status,o.updated_at AS "updatedAt",o.assigned_to AS "assignedTo",COALESCE((SELECT json_agg(json_build_object('body',c.body,'authorId',c.author_id,'createdAt',c.created_at) ORDER BY c.created_at) FROM conversations c WHERE c.order_id=o.id),'[]'::json) AS messages,u.display_name AS "customerName",u.username AS "customerUsername" FROM orders o LEFT JOIN users u ON u.discord_id=o.customer_id ORDER BY o.updated_at DESC LIMIT 100`
   : (access.design||access.packaging) ? await sql`SELECT o.id,o.order_number AS number,o.title,o.description,o.service,o.status,o.updated_at AS "updatedAt",o.assigned_to AS "assignedTo",COALESCE((SELECT json_agg(json_build_object('body',c.body,'authorId',c.author_id,'createdAt',c.created_at) ORDER BY c.created_at) FROM conversations c WHERE c.order_id=o.id),'[]'::json) AS messages,u.display_name AS "customerName",u.username AS "customerUsername" FROM orders o LEFT JOIN users u ON u.discord_id=o.customer_id WHERE o.assigned_to=${session.id} OR o.assigned_to IS NULL ORDER BY o.updated_at DESC LIMIT 100` : [];
  const tickets=access.elevated||access.oversight ? await sql`SELECT t.id,t.ticket_number AS number,t.subject,t.category,t.status,t.updated_at AS "updatedAt",t.assigned_to AS "assignedTo",COALESCE((SELECT json_agg(json_build_object('body',c.body,'authorId',c.author_id,'createdAt',c.created_at) ORDER BY c.created_at) FROM conversations c WHERE c.ticket_id=t.id),'[]'::json) AS messages,u.display_name AS "customerName",u.username AS "customerUsername" FROM tickets t LEFT JOIN users u ON u.discord_id=t.customer_id ORDER BY t.updated_at DESC LIMIT 100`
   : access.support ? await sql`SELECT t.id,t.ticket_number AS number,t.subject,t.category,t.status,t.updated_at AS "updatedAt",t.assigned_to AS "assignedTo",COALESCE((SELECT json_agg(json_build_object('body',c.body,'authorId',c.author_id,'createdAt',c.created_at) ORDER BY c.created_at) FROM conversations c WHERE c.ticket_id=t.id),'[]'::json) AS messages,u.display_name AS "customerName",u.username AS "customerUsername" FROM tickets t LEFT JOIN users u ON u.discord_id=t.customer_id WHERE t.assigned_to=${session.id} OR t.assigned_to IS NULL ORDER BY t.updated_at DESC LIMIT 100` : [];
  return NextResponse.json({orders,tickets,access},{headers:{"Cache-Control":"no-store"}});
 } catch(e) { console.error("Kairo staff queue:",e); return NextResponse.json({error:"Couldn't load the staff queues."},{status:503}); }
}
export async function PATCH(request:NextRequest) {
 const a=await auth(request); if("error" in a)return a.error;
 try {
  const body=await request.json() as {type?:"order"|"ticket";id?:string;action?:"status"|"claim"|"reply";status?:string;message?:string};
  const {type,id,action}=body; if(!type||!id||!action)return NextResponse.json({error:"Missing staff action details."},{status:400});
  const {sql,session,access}=a;
  const allowed=type==="ticket"?access.support||access.oversight:type==="order"?access.design||access.packaging||access.oversight:false;
  if(!allowed)return NextResponse.json({error:"Your Discord role doesn't have access to this queue."},{status:403});
  const target=type==="ticket"?(await sql`SELECT id,customer_id,assigned_to FROM tickets WHERE id=${id} LIMIT 1`)[0]:(await sql`SELECT id,customer_id,assigned_to FROM orders WHERE id=${id} LIMIT 1`)[0];
  if(!target)return NextResponse.json({error:"That item no longer exists."},{status:404});
  if(!access.elevated&&!access.oversight&&target.assigned_to&&target.assigned_to!==session.id)return NextResponse.json({error:"This item is assigned to another staff member."},{status:403});
  await sql`INSERT INTO users (discord_id,username,display_name) VALUES (${session.id},${session.username},${session.globalName||session.username}) ON CONFLICT (discord_id) DO UPDATE SET username=EXCLUDED.username,display_name=EXCLUDED.display_name,updated_at=NOW()`;
  if(action==="claim") {
   if(type==="ticket")await sql`UPDATE tickets SET assigned_to=${session.id},updated_at=NOW() WHERE id=${id}`;
   else await sql`UPDATE orders SET assigned_to=${session.id},updated_at=NOW() WHERE id=${id}`;
  } else if(action==="status") {
   const valid=type==="ticket"?["open","waiting","resolved","closed"]:["pending","reviewing","in_progress","revision","completed","cancelled"];
   if(!body.status||!valid.includes(body.status))return NextResponse.json({error:"Invalid status."},{status:400});
   if(type==="ticket")await sql`UPDATE tickets SET status=${body.status},updated_at=NOW() WHERE id=${id}`;
   else await sql`UPDATE orders SET status=${body.status},updated_at=NOW() WHERE id=${id}`;
  } else if(action==="reply") {
   const message=body.message?.trim(); if(!message||message.length>5000)return NextResponse.json({error:"Write a reply of up to 5,000 characters."},{status:400});
   if(type==="ticket")await sql`INSERT INTO conversations(ticket_id,author_id,body) VALUES (${id},${session.id},${message})`;
   else await sql`INSERT INTO conversations(order_id,author_id,body) VALUES (${id},${session.id},${message})`;
   if(type==="ticket")await sql`UPDATE tickets SET status='waiting',updated_at=NOW() WHERE id=${id}`;
   else await sql`UPDATE orders SET updated_at=NOW() WHERE id=${id}`;
  } else return NextResponse.json({error:"Unsupported action."},{status:400});
  await sql`INSERT INTO activity_log(actor_id,action,target_type,target_id) VALUES (${session.id},${"staff_"+action},${type},${id})`;
  return NextResponse.json({success:true});
 } catch(e) { console.error("Kairo staff action:",e); return NextResponse.json({error:"That staff action couldn't be saved."},{status:503}); }
}
