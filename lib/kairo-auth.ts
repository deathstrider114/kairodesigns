import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export const COOKIE_NAME = "kairo_session";
const key = () => {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("SESSION_SECRET must be at least 32 characters.");
  return new TextEncoder().encode(secret);
};
export type KairoSession = {
  id:string; username:string; displayName:string; avatar:string;
  roles:string[]; roleNames:string[];
  permissions:{customerRelations:boolean;designers:boolean;packaging:boolean;supervision:boolean;management:boolean;executives:boolean;staff:boolean};
};
export async function createSession(data:KairoSession) {
  return new SignJWT(data).setProtectedHeader({alg:"HS256"}).setIssuedAt().setExpirationTime("7d").sign(key());
}
export async function readSession():Promise<KairoSession|null> {
  try {
    const token=(await cookies()).get(COOKIE_NAME)?.value;
    if(!token) return null;
    const {payload}=await jwtVerify(token,key());
    return payload as unknown as KairoSession;
  } catch { return null; }
}
const ids={customerRelations:"1577680761291538462",creative:"1577677239707898009",packaging:"1577680835350503684",supervision:"1582505645729644734",management:"1577641680214040718",executives:"1577634063857221773"};
export function permissionsFor(roles:string[]) {
 const customerRelations=roles.includes(ids.customerRelations), designers=roles.includes(ids.creative)||roles.includes(ids.packaging), packaging=roles.includes(ids.packaging), supervision=roles.includes(ids.supervision), management=roles.includes(ids.management), executives=roles.includes(ids.executives);
 return {customerRelations,designers,packaging,supervision,management,executives,staff:customerRelations||designers||supervision||management||executives};
}
