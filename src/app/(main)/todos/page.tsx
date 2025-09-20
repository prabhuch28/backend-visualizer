"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Trash2, ListTodo } from 'lucide-react';

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export default function TodosPage() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Explore the Playground", completed: true },
    { id: 2, text: "Read the API documentation", completed: false },
    { id: 3, text: "Try the Concept Simplifier", completed: false },
  ]);
  const [newTodo, setNewTodo] = useState("");

  const handleAddTodo = () => {
    if (newTodo.trim() === "") return;
    setTodos([
      ...todos,
      { id: Date.now(), text: newTodo, completed: false },
    ]);
    setNewTodo("");
  };

  const handleToggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  
  const completedCount = todos.filter(t => t.completed).length;
  const totalCount = todos.length;

  return (
    <div className="container mx-auto max-w-2xl py-12 px-4 md:px-6">
      <div className="space-y-4 text-center mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
          My Todo List
        </h1>
        <p className="text-muted-foreground md:text-xl">
          Keep track of your tasks and stay productive.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <ListTodo className="h-6 w-6" />
            <span>Your Tasks ({completedCount}/{totalCount})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-6">
            <Input
              type="text"
              placeholder="Add a new task..."
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddTodo()}
            />
            <Button onClick={handleAddTodo}>Add Task</Button>
          </div>

          <div className="space-y-3">
            {todos.length > 0 ? (
                todos.map((todo) => (
                    <div
                        key={todo.id}
                        className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-muted/50"
                    >
                        <Checkbox
                            id={`todo-${todo.id}`}
                            checked={todo.completed}
                            onCheckedChange={() => handleToggleTodo(todo.id)}
                            className="h-5 w-5"
                        />
                        <label
                            htmlFor={`todo-${todo.id}`}
                            className={`flex-1 text-sm font-medium cursor-pointer ${
                                todo.completed ? 'text-muted-foreground line-through' : ''
                            }`}
                        >
                            {todo.text}
                        </label>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={() => handleDeleteTodo(todo.id)}
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                ))
            ) : (
                <p className="text-center text-muted-foreground py-4">No tasks yet. Add one above to get started!</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
