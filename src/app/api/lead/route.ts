import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const payload = {
      name: formData.get("name")?.toString() ?? "",
      phone: formData.get("phone")?.toString() ?? "",
      areas: formData.get("areas")?.toString() ?? "",
      budget: formData.get("budget")?.toString() ?? "",
      message: formData.get("message")?.toString() ?? "",
      createdAt: new Date().toISOString(),
    };

    // For now we just log the lead payload on the server.
    // In production, integrate with email, CRM or WhatsApp Business API here.
    console.log("New lead from website contact form:", payload);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error handling lead submission:", error);
    return NextResponse.json({ ok: false, error: "Something went wrong." }, { status: 500 });
  }
}

