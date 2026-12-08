import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      organisationType?: string;
      whoYouSupport?: string;
      collaboration?: string;
      email?: string;
    };

    const organisationType = body.organisationType?.trim() ?? "";
    const whoYouSupport = body.whoYouSupport?.trim() ?? "";
    const collaboration = body.collaboration?.trim() ?? "";
    const email = body.email?.trim() ?? "";

    if (!organisationType || !whoYouSupport || !collaboration) {
      return NextResponse.json(
        { error: "Please complete all three partnership fields so our team can route your enquiry." },
        { status: 400 },
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid contact email address." },
        { status: 400 },
      );
    }

    const payload = {
      organisationType,
      whoYouSupport,
      collaboration,
      email: email || undefined,
      submittedAt: new Date().toISOString(),
    };

    const webhook = process.env.PARTNERSHIP_WEBHOOK_URL;
    if (webhook) {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => {});
    }

    return NextResponse.json({
      ok: true,
      reference: `PLY-${Date.now().toString(36).toUpperCase().slice(-6)}`,
    });
  } catch {
    return NextResponse.json(
      { error: "We could not submit your partnership note right now. Please try again." },
      { status: 500 },
    );
  }
}
