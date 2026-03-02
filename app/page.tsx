'use client';

import { Todo } from '@/generated/prisma/client';
import { Todos } from '@/lib/todos';
import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const [title, setTitle] = useState<string>('');
  const [todos, setTodos] = useState<Todo[]>([]);

  async function getTodos() {
    const todos = await Todos.get();
    setTodos(todos);
  }

  async function addTodo() {
    if (!title.trim()) return;
    await Todos.create(title);
    setTitle('');
    getTodos();
  }

  async function deleteTodo(id: number) {
    await Todos.remove(id);
    getTodos();
  }

  async function toggleTodo(id: number, completed: boolean) {
    await fetch('/api/todos', {
      method: 'PATCH',
      body: JSON.stringify({ id, completed }),
    });

    getTodos();
  }

  useEffect(() => {
    (async () => await getTodos())();
  }, []);

  return (
    <div className='flex justify-center pt-20 bg-muted min-h-screen'>
      <Card className='w-112.5 shadow-xl'>
        <CardContent className='p-6 space-y-6'>
          <h1 className='text-2xl font-semibold'>🧪 Todo App</h1>

          {/* Input Section */}
          <div className='flex gap-2'>
            <Input placeholder='Enter your task' value={title} onChange={(e) => setTitle(e.target.value)} />
            <Button onClick={addTodo}>Add</Button>
          </div>

          {/* Todo List */}
          <ul className='space-y-3'>
            <AnimatePresence>
              {todos.map((todo) => (
                <motion.li
                  key={todo.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className='flex justify-between items-center p-3 rounded-lg border bg-background'
                >
                  <div className='flex items-center gap-3'>
                    <Checkbox checked={todo.completed} onCheckedChange={() => toggleTodo(todo.id, !todo.completed)} />

                    <span
                      className={`transition-all duration-200 ${
                        todo.completed ? 'line-through text-muted-foreground' : ''
                      }`}
                    >
                      {todo.title}
                    </span>
                  </div>

                  <Button variant='destructive' size='sm' onClick={() => deleteTodo(todo.id)}>
                    Remove
                  </Button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
