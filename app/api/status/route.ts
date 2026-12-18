import { NextResponse } from "next/server";

const startedAt = Date.now();

const formatUptime = (seconds: number) => Math.floor(seconds / 60) + "m " + Math.floor(seconds % 60) + "s";

export const GET = () => {
  const uptimeSeconds = (Date.now() - startedAt) / 1000;
  return NextResponse.json({ ok: true, uptime: formatUptime(uptimeSeconds) });
};
