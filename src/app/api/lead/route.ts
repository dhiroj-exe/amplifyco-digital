import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, businessName, serviceInterested, message, subject } = body;

    // Basic validation
    if (!name || !email) {
      return NextResponse.json(
        { error: 'Name and email are required fields.' },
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
    if (phone && (typeof phone !== 'string' || phone.length > 50)) {
      return NextResponse.json({ error: 'Invalid phone format or length.' }, { status: 400 });
    }
    if (businessName && (typeof businessName !== 'string' || businessName.length > 100)) {
      return NextResponse.json({ error: 'Business name exceeds maximum length.' }, { status: 400 });
    }
    if (serviceInterested && (typeof serviceInterested !== 'string' || serviceInterested.length > 100)) {
      return NextResponse.json({ error: 'Service interest exceeds maximum length.' }, { status: 400 });
    }
    if (subject && (typeof subject !== 'string' || subject.length > 100)) {
      return NextResponse.json({ error: 'Subject exceeds maximum length.' }, { status: 400 });
    }
    if (message && (typeof message !== 'string' || message.length > 2000)) {
      return NextResponse.json({ error: 'Message exceeds maximum length.' }, { status: 400 });
    }

    if (!supabaseAdmin) {
      console.warn('Supabase not configured. Simulating lead capture for development.');
      return NextResponse.json({ success: true, message: 'Lead captured successfully (simulated).' });
    }

    // Insert into Supabase
    const { data, error } = await supabaseAdmin
      .from('leads')
      .insert([
        {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone ? phone.trim() : null,
          business_name: businessName ? businessName.trim() : null,
          service_interested: (serviceInterested || subject || '').trim() || null,
          message: message ? message.trim() : null,
        },
      ])
      .select();

    if (error) {
      console.error('Error inserting lead to Supabase:', error);
      return NextResponse.json(
        { error: 'Failed to capture lead. Database error.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Unexpected error in lead capture:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred.' },
      { status: 500 }
    );
  }
}
