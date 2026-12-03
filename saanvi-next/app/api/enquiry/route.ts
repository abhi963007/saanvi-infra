import { NextResponse } from "next/server";

interface EnquiryPayload {
  name?: string;
  phone?: string;
  email?: string;
  project?: string;
  enquiryType?: "buy" | "jd";
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;
    const name = (body.name || "").trim();
    const phone = (body.phone || "").trim();
    const email = (body.email || "").trim();
    const project = (body.project || "General Enquiry").trim();
    const enquiryType = body.enquiryType === "jd" ? "jd" : "buy";
    const message = (body.message || "").trim();

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile / WhatsApp number." },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // TODO: Wire production CRM / SMTP / Resend email dispatch using server environment variables.
    const submission = {
      receivedAt: new Date().toISOString(),
      name,
      phone,
      email: email || null,
      project,
      enquiryType,
      message: message || null,
    };

    return NextResponse.json({
      ok: true,
      message:
        "Thank you! Your enquiry has been validated. (TODO: Connect CRM/email webhook for automated dispatch—please also tap WhatsApp Sales for instant response.)",
      submission,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
