import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export interface ReservationRecord {
  id: string;
  confirmationCode: string;
  outlet: "salt-lake" | "gariahat";
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  status: "pending_confirmation" | "confirmed" | "cancelled";
  createdAt: string;
  source: "website";
}

export interface ContactInquiryRecord {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  createdAt: string;
}

const DATA_DIR = process.env.VERCEL
  ? path.join("/tmp", "out-n-beyond-data")
  : path.join(process.cwd(), "data");
const RESERVATIONS_FILE = path.join(DATA_DIR, "reservations.json");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");

async function ensureDir() {
  await mkdir(DATA_DIR, { recursive: true });
}

async function readJsonArray<T>(filePath: string): Promise<T[]> {
  try {
    const raw = await readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function getReservations(): Promise<ReservationRecord[]> {
  return readJsonArray<ReservationRecord>(RESERVATIONS_FILE);
}

export async function saveReservation(
  record: ReservationRecord
): Promise<ReservationRecord> {
  await ensureDir();
  const list = await getReservations();
  list.unshift(record);
  await writeFile(RESERVATIONS_FILE, JSON.stringify(list, null, 2), "utf8");
  return record;
}

export async function updateReservationStatus(
  id: string,
  status: ReservationRecord["status"]
): Promise<ReservationRecord | null> {
  await ensureDir();
  const list = await getReservations();
  const idx = list.findIndex((item) => item.id === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], status };
  await writeFile(RESERVATIONS_FILE, JSON.stringify(list, null, 2), "utf8");
  return list[idx];
}

export async function getInquiries(): Promise<ContactInquiryRecord[]> {
  return readJsonArray<ContactInquiryRecord>(INQUIRIES_FILE);
}

export async function saveInquiry(
  record: ContactInquiryRecord
): Promise<ContactInquiryRecord> {
  await ensureDir();
  const list = await getInquiries();
  list.unshift(record);
  await writeFile(INQUIRIES_FILE, JSON.stringify(list, null, 2), "utf8");
  return record;
}
