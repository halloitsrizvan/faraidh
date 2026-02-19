import dbConnect from '@/lib/mongodb';
import Package from '@/models/Package';
import { NextResponse } from 'next/server';

export async function GET() {
    await dbConnect();
    // Placeholder response since connection isn't configured
    return NextResponse.json({ success: true, data: [] });
}
