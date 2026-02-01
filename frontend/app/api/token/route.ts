import { AccessToken } from "livekit-server-sdk";
import { NextRequest, NextResponse } from "next/server";

async function generateToken(room: string, username?: string, metadata?: any) {
  const apiKey = process.env.LIVEKIT_API_KEY;
  const apiSecret = process.env.LIVEKIT_API_SECRET;
  const wsUrl = process.env.LIVEKIT_URL;

  if (!apiKey || !apiSecret || !wsUrl) {
    throw new Error("Server misconfigured - missing LiveKit credentials");
  }

  const at = new AccessToken(apiKey, apiSecret, {
    identity: username || `user-${Math.random().toString(36).substring(7)}`,
    ttl: "10m",
    metadata: JSON.stringify(metadata || {}),
  });

  at.addGrant({
    room,
    roomJoin: true,
    canPublish: true,
    canPublishData: true,
    canSubscribe: true,
  });

  return {
    token: await at.toJwt(),
    url: wsUrl,
  };
}

export async function GET(request: NextRequest) {
  const room = request.nextUrl.searchParams.get("room");
  const username = request.nextUrl.searchParams.get("username");
  const startupIdea = request.nextUrl.searchParams.get("idea");
  const mode = request.nextUrl.searchParams.get("mode") || "mentor";

  if (!room) {
    return NextResponse.json({ error: 'Missing "room" query parameter' }, { status: 400 });
  }

  try {
    const { token, url } = await generateToken(room, username || undefined, {
      startupIdea: startupIdea || "",
      agentMode: mode
    });
    return NextResponse.json({ token, url });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { room, username, idea, mode, context } = body;

    if (!room) {
      return NextResponse.json({ error: 'Missing "room" parameter' }, { status: 400 });
    }

    const { token, url } = await generateToken(room, username, {
      startupIdea: idea || "",
      agentMode: mode || "mentor",
      context: context || ""
    });

    return NextResponse.json({ token, url });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
