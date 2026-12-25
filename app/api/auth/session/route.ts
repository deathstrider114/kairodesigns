import { NextRequest, NextResponse } from "next/server";
import { COOKIE_NAME, readSessionToken } from "../../../../lib/kairo-session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GUILD_ID = "1577629240445116496";
const ROLE_IDS = {
  customerRelations: "1577680761291538462",
  designers: "1577677239707898009",
  packaging: "1577680835350503684",
  supervision: "1582505645729644734",
  management: "1577641680214040718",
  executives: "1577634063857221773",
};

export async function GET(request: NextRequest) {
  const session = readSessionToken(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const botToken = process.env.DISCORD_BOT_TOKEN;
  if (!botToken) {
    return NextResponse.json({ error: "The Kairo Operations bot is not configured." }, { status: 503 });
  }

  try {
    const response = await fetch(
      `https://discord.com/api/v10/guilds/${GUILD_ID}/members/${session.id}`,
      { headers: { Authorization: `Bot ${botToken}` }, cache: "no-store" }
    );
    if (response.status === 404) {
      const expired = NextResponse.json({ authenticated: false }, { status: 401 });
      expired.cookies.delete(COOKIE_NAME);
      return expired;
    }
    if (!response.ok) throw new Error(`Discord returned ${response.status}`);

    const member = await response.json() as { roles: string[] };
    const roles = member.roles;
    const has = (id: string) => roles.includes(id);
    const permissions = {
      customerRelations: has(ROLE_IDS.customerRelations),
      designers: has(ROLE_IDS.designers) || has(ROLE_IDS.packaging),
      packaging: has(ROLE_IDS.packaging),
      supervision: has(ROLE_IDS.supervision),
      management: has(ROLE_IDS.management),
      executives: has(ROLE_IDS.executives),
      staff: Object.values(ROLE_IDS).some(has),
    };

    return NextResponse.json({
      authenticated: true,
      user: {
        id: session.id,
        username: session.username,
        displayName: session.globalName || session.username,
        avatar: session.avatar
          ? `https://cdn.discordapp.com/avatars/${session.id}/${session.avatar}.${session.avatar.startsWith("a_") ? "gif" : "png"}?size=128`
          : "https://cdn.discordapp.com/embed/avatars/0.png",
      },
      permissions,
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Kairo session role check failed:", error);
    return NextResponse.json({ error: "Couldn't verify your current Discord roles." }, { status: 502 });
  }
}
