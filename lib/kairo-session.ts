import { createHmac, timingSafeEqual } from "node:crypto";

export type KairoSession = {
  id: string;
  username: string;
  globalName: string | null;
  avatar: string | null;
  expiresAt: number;
};

const COOKIE_NAME = "kairo_session";

function secret() {
  const value = process.env.DISCORD_CLIENT_SECRET;
  if (!value) throw new Error("DISCORD_CLIENT_SECRET is not configured.");
  return value;
}

function sign(value: string) {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}

export function createSessionToken(session: KairoSession) {
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readSessionToken(token?: string): KairoSession | null {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;

  const expected = sign(payload);
  const receivedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (receivedBuffer.length !== expectedBuffer.length || !timingSafeEqual(receivedBuffer, expectedBuffer)) {
    return null;
  }

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as KairoSession;
    if (!session.id || !session.expiresAt || session.expiresAt <= Date.now()) return null;
    return session;
  } catch {
    return null;
  }
}

export { COOKIE_NAME };
