import { NextResponse } from "next/server";

export const revalidate = 300;

const GUILD_ID = "1577629240445116496";
const TEAM_ROLES = [
  { id: "1577634063857221773", name: "Board of Executives" },
  { id: "1577641680214040718", name: "Management" },
  { id: "1582505645729644734", name: "Supervision" },
  { id: "1577680761291538462", name: "Customer Support" },
];
const ROLE_PRIORITY = TEAM_ROLES.map((role) => role.id);
const CREATIVE_ROLES = [
  { id: "1577677239707898009", name: "Creative Team" },
  { id: "1577680835350503684", name: "Packaging" },
];
const EMPLOYEE_ROLE = { id: "1583167826850615366", name: "Employee of the Month" };

type DiscordRole = {
  id: string;
  name: string;
  position: number;
  managed: boolean;
};
type DiscordUser = {
  id: string;
  username: string;
  global_name: string | null;
  avatar: string | null;
};
type DiscordMember = {
  nick: string | null;
  roles: string[];
  user: DiscordUser;
};

async function discordFetch<T>(path: string, token: string): Promise<T> {
  const response = await fetch(`https://discord.com/api/v10${path}`, {
    headers: { Authorization: `Bot ${token}` },
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error(`Discord returned ${response.status}`);
  }

  return (await response.json()) as T;
}

async function getGuildMembers(token: string): Promise<DiscordMember[]> {
  const members: DiscordMember[] = [];
  let after = "0";

  while (true) {
    const batch = await discordFetch<DiscordMember[]>(
      `/guilds/${GUILD_ID}/members?limit=1000&after=${after}`,
      token
    );
    members.push(...batch);
    if (batch.length < 1000) break;
    after = batch[batch.length - 1].user.id;
  }

  return members;
}

function present(
  member: DiscordMember,
  rolesById: Map<string, DiscordRole>,
  visibleRoleIds: string[]
) {
  const user = member.user;
  const visibleRoles = new Set(visibleRoleIds);
  const roles = member.roles
    .filter((roleId) => visibleRoles.has(roleId))
    .map((roleId) => rolesById.get(roleId))
    .filter((role): role is DiscordRole => Boolean(role && role.id !== GUILD_ID && !role.managed))
    .sort((a, b) => b.position - a.position)
    .map((role) => ({ id: role.id, name: role.name }));

  return {
    id: user.id,
    name: member.nick || user.global_name || user.username,
    username: user.username,
    avatar: user.avatar
      ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${user.avatar.startsWith("a_") ? "gif" : "png"}?size=128`
      : "https://cdn.discordapp.com/embed/avatars/0.png",
    roles,
  };
}

export async function GET(request: Request) {
  const token = process.env.DISCORD_BOT_TOKEN;
  if (!token) {
    return NextResponse.json(
      { error: "The Discord bot token has not been configured in Vercel." },
      { status: 503 }
    );
  }

  const view = new URL(request.url).searchParams.get("view") || "team";
  if (!["team", "creative", "employee"].includes(view)) {
    return NextResponse.json({ error: "Unknown team view." }, { status: 400 });
  }

  try {
    const [members, discordRoles] = await Promise.all([
      getGuildMembers(token),
      discordFetch<DiscordRole[]>(`/guilds/${GUILD_ID}/roles`, token),
    ]);
    const rolesById = new Map(discordRoles.map((role) => [role.id, role]));
    const toMember = (member: DiscordMember, visibleRoles: { id: string }[]) =>
      present(member, rolesById, visibleRoles.map((role) => role.id));

    if (view === "creative") {
      const groups = CREATIVE_ROLES.map((role) => ({
        name: role.name,
        members: members
          .filter((member) => {
            const assignedRole = CREATIVE_ROLES.find((candidate) => member.roles.includes(candidate.id));
            return assignedRole?.id === role.id;
          })
          .map((member) => toMember(member, CREATIVE_ROLES))
          .sort((a, b) => a.name.localeCompare(b.name)),
      }));
      return NextResponse.json({ groups });
    }

    if (view === "employee") {
      const employees = members
        .filter((member) => member.roles.includes(EMPLOYEE_ROLE.id))
        .map((member) => toMember(member, [EMPLOYEE_ROLE]))
        .sort((a, b) => a.name.localeCompare(b.name));
      return NextResponse.json({ groups: [{ name: EMPLOYEE_ROLE.name, members: employees }] });
    }

    const groups = TEAM_ROLES.map((role) => ({
      name: role.name,
      members: members
        .filter((member) => ROLE_PRIORITY.find((roleId) => member.roles.includes(roleId)) === role.id)
        .map((member) => toMember(member, TEAM_ROLES))
        .sort((a, b) => a.name.localeCompare(b.name)),
    }));

    return NextResponse.json({ groups });
  } catch (error) {
    console.error("Kairo Discord directory error:", error);
    return NextResponse.json(
      { error: "Couldn't load the Discord team. Check the bot token, server access and Server Members Intent." },
      { status: 502 }
    );
  }
}
