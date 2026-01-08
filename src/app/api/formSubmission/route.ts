import { NextResponse } from "next/server";
import { connectDB } from "@/config/dbconfig";
import { FormSubmission } from "@/model/Form";

export async function POST(req: Request) {
  try {
    const { name, email, phone } = await req.json();

    if (!name || !email || !phone) {
      return NextResponse.json(
        { message: "All fields are required." },
        { status: 400 }
      );
    }

    await connectDB();

    const newForm = await FormSubmission.create({ name, email, phone });

    return NextResponse.json({ success: true, data: newForm }, { status: 201 });
  } catch (error) {
    console.error("Form Submission Error:", error);
    return NextResponse.json(
      { message: "Server error. Try again later." },
      { status: 500 }
    );
  }
}
