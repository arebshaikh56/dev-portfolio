import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  const data = await req.formData();
  const name = data.get("name") as string;
  const email = data.get("email") as string;
  const message = data.get("message") as string;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail", // or outlook, smtp, etc.
      auth: {
        user: process.env.EMAIL_USER, // set in .env.local
        pass: process.env.EMAIL_PASS, // app password
      },
    });

    await transporter.sendMail({
      from: email,
      to: process.env.EMAIL_USER,
      subject: `New message from ${name}`,
      text: message,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ success: false, error: err }, { status: 500 });
  }
}
