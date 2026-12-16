import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Please provide a valid email address' },
        { status: 400 }
      );
    }

    const apiKey = process.env.BUTTONDOWN_API_KEY;

    if (!apiKey) {
      console.error('BUTTONDOWN_API_KEY is not configured');
      return NextResponse.json(
        { error: 'Email service is not configured' },
        { status: 500 }
      );
    }

    const response = await fetch('https://api.buttondown.email/v1/subscribers', {
      method: 'POST',
      headers: {
        Authorization: `Token ${apiKey}`,
        'Content-Type': 'application/json',
        // A returning subscriber is merged into their existing record (tags are
        // combined) instead of failing, so nobody is blocked from a second guide.
        'X-Buttondown-Collision-Behavior': 'add',
      },
      body: JSON.stringify({
        email_address: email.trim(),
        tags: ['publication-download'],
      }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      // Fallback if Buttondown still reports a duplicate: an existing
      // subscriber is a success. Covers both the current error shape
      // ({ code, detail }) and the older field-keyed shape.
      const code = String(data.code ?? '');
      const detail = JSON.stringify(data).toLowerCase();
      const isDuplicate =
        response.status === 400 &&
        (code.includes('already') ||
          code.includes('exists') ||
          Boolean(data.email_address || data.email) ||
          detail.includes('already'));
      if (isDuplicate) {
        return NextResponse.json({ success: true, alreadySubscribed: true });
      }

      console.error('Buttondown API error:', response.status, JSON.stringify(data));
      return NextResponse.json(
        { error: "Couldn't subscribe. Please try again." },
        { status: response.status }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Subscribe error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
