import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

type Body = {
  id: number;
  completed: boolean;
};

export async function GET() {
  const todos = await prisma.todo.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(todos);
}

export async function POST(request: Request) {
  const body: { title: string } = await request.json();

  if (!body) {
    return NextResponse.json({ message: 'No title was provided' }, { status: 400 });
  }

  const todo = await prisma.todo.create({
    data: {
      title: body.title,
    },
  });

  return NextResponse.json(todo, { status: 201 });
}

export async function DELETE(request: Request) {
  const body: { id: number } = await request.json();

  await prisma.todo.delete({
    where: {
      id: body.id,
    },
  });

  return NextResponse.json(null);
}

export async function PATCH(request: Request) {
  const body: Body = await request.json();
  await prisma.todo.update({
    where: {
      id: body.id,
    },
    data: {
      completed: body.completed,
    },
  });

  return NextResponse.json(null, { status: 200 });
}

