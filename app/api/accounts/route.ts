import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const accounts = await prisma.googleAccount.findMany({
      orderBy: { connectedAt: 'desc' },
    });

    // Map to response format (excluding sensitive tokens)
    const accountsResponse = accounts.map((account) => ({
      id: account.id,
      email: account.email,
      name: account.name,
      picture: account.picture,
      connectedAt: account.connectedAt,
      services: {
        gmail: account.gmailEnabled,
        drive: account.driveEnabled,
        sheets: account.sheetsEnabled,
      },
    }));

    return NextResponse.json(accountsResponse);
  } catch (error) {
    console.error('Failed to fetch accounts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch accounts' },
      { status: 500 }
    );
  }
}
