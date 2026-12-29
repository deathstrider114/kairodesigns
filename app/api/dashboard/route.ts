import { NextRequest, NextResponse } from "next/server";
import { COOKIE_NAME, readSessionToken } from "../../../lib/kairo-session";
import { neon } from "@neondatabase/serverless";
export const runtime = "nodejs";
function database() {
  if(!process.env.DATABASE_URL) throw new Error("DATABASE_URL is missing.");
  return neon(process.env.DATABASE_URL);
}
function session(request:NextRequest) { return readSessionToken(request.cookies.get(COOKIE_NAME)?.value); }

export async function GET(request:NextRequest) {
  const user=session(request);
  if(!user) return NextResponse.json({error:"Sign in required."},{status:401});
  try {
    const sql=database();
    const [orders,tickets,counts]=await Promise.all([
      sql`SELECT o.id,o.order_number AS number,o.title,o.description,o.service,o.status,o.updated_at AS "updatedAt",COALESCE((SELECT json_agg(json_build_object('body',c.body,'authorId',c.author_id,'createdAt',c.created_at) ORDER BY c.created_at) FROM conversations c WHERE c.order_id=o.id AND c.internal=FALSE),'[]'::json) AS messages FROM orders o WHERE o.customer_id=${user.id} ORDER BY o.updated_at DESC LIMIT 8`,
      sql`SELECT t.id,t.ticket_number AS number,t.subject,t.status,t.updated_at AS "updatedAt",COALESCE((SELECT json_agg(json_build_object('body',c.body,'authorId',c.author_id,'createdAt',c.created_at) ORDER BY c.created_at) FROM conversations c WHERE c.ticket_id=t.id AND c.internal=FALSE),'[]'::json) AS messages FROM tickets t WHERE t.customer_id=${user.id} ORDER BY t.updated_at DESC LIMIT 8`,
      sql`SELECT (SELECT COUNT(*)::int FROM orders WHERE customer_id=${user.id}) AS orders,(SELECT COUNT(*)::int FROM orders WHERE customer_id=${user.id} AND status IN ('pending','reviewing','in_progress','revision')) AS "activeOrders",(SELECT COUNT(*)::int FROM tickets WHERE customer_id=${user.id}) AS tickets,(SELECT COUNT(*)::int FROM tickets WHERE customer_id=${user.id} AND status IN ('open','waiting')) AS "openTickets"`
    ]);
    return NextResponse.json({orders,tickets,summary:counts[0]},{headers:{"Cache-Control":"no-store"}});
  } catch(error) {
    console.error("Kairo dashboard data:",error);
    return NextResponse.json({error:"The dashboard database is not ready. Run database/schema.sql and configure DATABASE_URL."},{status:503});
  }
}
