import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, preferredTime, message } = body;

    // Basic validation
    if (!name || !email || !preferredTime) {
      return NextResponse.json(
        { error: 'Name, email, and preferred time are required fields.' },
        { status: 400 }
      );
    }

    // Security Enhancement: Input validation and length limits
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (typeof email !== 'string' || !emailRegex.test(email.trim()) || email.length > 254) {
      return NextResponse.json({ error: 'Invalid email format or length.' }, { status: 400 });
    }
    if (typeof name !== 'string' || name.trim().length === 0 || name.length > 100) {
      return NextResponse.json({ error: 'Invalid name format or length.' }, { status: 400 });
    }
    if (typeof preferredTime !== 'string' || preferredTime.trim().length === 0 || preferredTime.length > 100) {
      return NextResponse.json({ error: 'Invalid preferred time format or length.' }, { status: 400 });
    }
    if (phone && (typeof phone !== 'string' || phone.length > 50)) {
      return NextResponse.json({ error: 'Invalid phone format or length.' }, { status: 400 });
    }
    if (message && (typeof message !== 'string' || message.length > 2000)) {
      return NextResponse.json({ error: 'Message exceeds maximum length.' }, { status: 400 });
    }

    if (!supabaseAdmin) {
      console.warn('Supabase not configured. Simulating meeting request capture for development.');
      return NextResponse.json({ success: true, message: 'Meeting request captured successfully (simulated).' });
    }

    // Insert into Supabase
    const { data, error } = await supabaseAdmin
      .from('meeting_requests')
      .insert([
        {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone ? phone.trim() : null,
          preferred_time: preferredTime.trim(),
          message: message ? message.trim() : null,
        },
      ])
      .select();

    if (error) {
      console.error('Error inserting meeting request to Supabase:', error);
      return NextResponse.json(
        { error: 'Failed to capture meeting request. Database error.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Unexpected error in meeting request capture:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred.' },
      { status: 500 }
    );
  }
}
