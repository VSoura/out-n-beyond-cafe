import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import crypto from "node:crypto";
import { saveInquiry } from "@/lib/storage";

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(120),
  phone: z.string().trim().max(25).optional(),
  subject: z.string().trim().min(2, "Please add a short subject.").max(120),
  message: z.string().trim().min(10, "Please share a few more details (at least 10 characters).").max(2000),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = inquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const record = await saveInquiry({
      id: crypto.randomUUID(),
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || undefined,
      subject: parsed.data.subject,
      message: parsed.data.message,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        inquiry: record,
        message: "Thank you — your message has been saved for the Out n Beyond team.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to send your message right now. Please email or call us directly." },
      { status: 500 }
    );
  }
}
