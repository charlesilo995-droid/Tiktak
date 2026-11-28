import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  const { name, username, email, password } = await request.json();
  if (!name || !username || !email || password?.length < 8) return NextResponse.json({ error: 'Invalid registration details' }, { status: 400 });
  const existing = await prisma.user.findFirst({ where: { OR: [{ email }, { username }] } });
  if (existing) return NextResponse.json({ error: 'Email or username is already in use' }, { status: 409 });
  const user = await prisma.user.create({ data: { name, username, email, password: await bcrypt.hash(password, 12) } });
  return NextResponse.json({ id: user.id, name: user.name, username: user.username, email: user.email }, { status: 201 });
}
