import type { Todo } from '@/generated/prisma/client';

// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace Todos {
  export async function get(): Promise<Todo[]> {
    const res = await fetch('/api/todos');
    const data: Todo[] = await res.json();
    return data;
  }

  export async function create(title: string) {
    await fetch('/api/todos', {
      method: 'POST',
      body: JSON.stringify({ title }),
    });
  }

  export async function remove(id: number) {
    await fetch('/api/todos', {
      method: 'DELETE',
      body: JSON.stringify({ id }),
    });
  }
}
