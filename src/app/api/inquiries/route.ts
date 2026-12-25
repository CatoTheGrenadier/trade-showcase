import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { store } from "@/lib/storage";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未授权访问" }, { status: 401 });
  }
  const inquiries = await store.getInquiries();
  return NextResponse.json(inquiries);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const message = String(body?.message || "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const inquiry = await store.createInquiry({
      name,
      email,
      company: String(body?.company || "").trim(),
      phone: String(body?.phone || "").trim(),
      country: String(body?.country || "").trim(),
      productId: body?.productId ? String(body.productId).trim() : undefined,
      productName: body?.productName
        ? String(body.productName).trim()
        : undefined,
      quantity: body?.quantity ? String(body.quantity).trim() : undefined,
      message,
    });

    return NextResponse.json(inquiry, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to submit inquiry." },
      { status: 400 }
    );
  }
}
