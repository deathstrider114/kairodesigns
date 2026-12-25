import { NextRequest, NextResponse } from "next/server";
import { createSessionToken, COOKIE_NAME } from "../../../../../lib/kairo-session";

export const runtime = "nodejs";

type DiscordUser = {
  id: string;
  username: string;
  global_name: string | null;
  avatar: string | null;
};

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const savedState = request.cookies.get("kairo_oauth_state")?.value;
  const origin = url.origin;

  if (!code || !state || !savedState || state !== savedState) {
    return NextResponse.redirect(new URL("/dashboard?login=failed", origin));
  }

  const clientId = process.env.DISCORD_CLIENT_ID;
  const clientSecret = process.env.DISCORD_CLIENT_SECRET;
  const botToken = process.env.DISCORD_BOT_TOKEN;
  if (!clientId || !clientSecret || !botToken) {
    return NextResponse.redirect(new URL("/dashboard?login=not-configured", origin));
  }

  try {
    const redirectUri = `${origin}/api/auth/discord/callback`;
    const tokenResponse = await fetch("https://discord.com/api/v10/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri,
      }),
      cache: "no-store",
    });
    if (!tokenResponse.ok) throw new Error("Discord token exchange failed.");
    const tokenData = await tokenResponse.json() as { access_token: string };

    const userResponse = await fetch("https://discord.com/api/v10/users/@me", {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
      cache: "no-store",
    });
    if (!userResponse.ok) throw new Error("Discord profile lookup failed.");
    const user = await userResponse.json() as DiscordUser;

    const memberResponse = await fetch(
      `https://discord.com/api/v10/guilds/1577629240445116496/members/${user.id}`,
      { headers: { Authorization: `Bot ${botToken}` }, cache: "no-store" }
    );
    if (!memberResponse.ok) {
      return NextResponse.redirect(new URL("/dashboard?login=not-in-server", origin));
    }

    const session = {
      id: user.id,
      username: user.username,
      globalName: user.global_name,
      avatar: user.avatar,
      expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
    };
    const response = NextResponse.redirect(new URL("/dashboard", origin));
    response.cookies.set(COOKIE_NAME, createSessionToken(session), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });
    response.cookies.delete("kairo_oauth_state");
    return response;
  } catch (error) {
    console.error("Kairo Discord login failed:", error);
    return NextResponse.redirect(new URL("/dashboard?login=failed", origin));
  }
}
