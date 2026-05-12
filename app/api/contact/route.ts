import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

type ContactRequest = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const emailHost = process.env.EMAIL_HOST;
const emailPort = Number(process.env.EMAIL_PORT || '587');
const emailUser = process.env.EMAIL_USER;
const emailPass = process.env.EMAIL_PASS;
const emailTo = process.env.EMAIL_TO || process.env.EMAIL_USER;

function createTransporter() {
  if (!emailHost || !emailUser || !emailPass) {
    throw new Error('Missing email configuration. Set EMAIL_HOST, EMAIL_USER, and EMAIL_PASS.');
  }

  return nodemailer.createTransport({
    host: emailHost,
    port: emailPort,
    secure: emailPort === 465,
    auth: {
      user: emailUser,
      pass: emailPass,
    },
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactRequest;

    if (!body.name || !body.email || !body.message) {
      return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 });
    }

    const transporter = createTransporter();

    await transporter.sendMail({
      from: `"Portfolio Contact" <${emailUser}>`,
      to: emailTo,
      subject: `${body.subject} — from ${body.name}`,
      text: `Name: ${body.name}\nEmail: ${body.email}\nSubject: ${body.subject}\n\n${body.message}`,
      html: `
        <div style="font-family: system-ui, sans-serif; color: #e2e8f0;">
          <h2>New portfolio message</h2>
          <p><strong>Name:</strong> ${body.name}</p>
          <p><strong>Email:</strong> ${body.email}</p>
          <p><strong>Subject:</strong> ${body.subject}</p>
          <div style="margin-top: 24px; white-space: pre-wrap;">${body.message}</div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unable to send email.' },
      { status: 500 }
    );
  }
}
