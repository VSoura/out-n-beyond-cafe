import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import crypto from "node:crypto";
import {
  getReservations,
  saveReservation,
  updateReservationStatus,
  type ReservationRecord,
} from "@/lib/storage";

const reservationSchema = z.object({
  outlet: z.enum(["salt-lake", "gariahat"]).default("salt-lake"),
  name: z.string().trim().min(2, "Please enter your full name (at least 2 characters).").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s\-()]{7,18}$/, "Please enter a valid contact number."),
  email: z.string().trim().email("Please enter a valid email address.").max(120),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid date (YYYY-MM-DD)."),
  time: z.string().trim().min(3, "Please select a preferred dining time.").max(20),
  guests: z.coerce
    .number()
    .int()
    .min(1, "At least 1 guest is required.")
    .max(20, "For parties over 20, please call us directly for private events."),
  specialRequests: z.string().trim().max(500).optional(),
});

const patchSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["pending_confirmation", "confirmed", "cancelled"]),
});

function getTodayKolkataISO(): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(new Date());
}

export async function GET() {
  const reservations = await getReservations();
  return NextResponse.json({
    reservations,
    storageMode: "local_json",
    note: "Stored locally in data/reservations.json. Connect PostgreSQL, Supabase, or Firestore for multi-instance production hosting.",
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = reservationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const todayKolkata = getTodayKolkataISO();
    if (parsed.data.date < todayKolkata) {
      return NextResponse.json(
        {
          error: "Validation failed",
          fieldErrors: {
            date: ["Reservations cannot be made for past dates. Please choose today or a future date."],
          },
        },
        { status: 400 }
      );
    }

    const codeSuffix = crypto.randomBytes(3).toString("hex").toUpperCase();
    const record: ReservationRecord = {
      id: crypto.randomUUID(),
      confirmationCode: `ONB-${codeSuffix}`,
      outlet: parsed.data.outlet,
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email,
      date: parsed.data.date,
      time: parsed.data.time,
      guests: parsed.data.guests,
      specialRequests: parsed.data.specialRequests || undefined,
      status: "pending_confirmation",
      createdAt: new Date().toISOString(),
      source: "website",
    };

    await saveReservation(record);

    return NextResponse.json(
      {
        reservation: record,
        message:
          "Reservation request saved. Real-time table availability is not connected yet — our team will confirm your table by phone or WhatsApp.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process your reservation request. Please try again." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
    }
    const updated = await updateReservationStatus(parsed.data.id, parsed.data.status);
    if (!updated) {
      return NextResponse.json({ error: "Reservation not found." }, { status: 404 });
    }
    return NextResponse.json({ reservation: updated });
  } catch {
    return NextResponse.json(
      { error: "Unable to update reservation status." },
      { status: 500 }
    );
  }
}
