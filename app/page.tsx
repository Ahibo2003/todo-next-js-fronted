'use client'
import { useState, useEffect } from 'react';
import { MdOutlineModeEditOutline } from "react-icons/md";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const Page = () => {
  const [todo, settodo] = useState<Todo[]>([]);
  const [light, setlight] = useState(false);

  const fetchdata = async () => {
    const res = await fetch('https://todo-laravel-backend.onrender.com/api/tasks');
    const data = await res.json();
    settodo(data);
  };

  useEffect(() => {
    fetchdata();
  }, []);

  const addtodo = async (title: string) => {
    const res = await fetch('https://todo-laravel-backend.onrender.com/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ title }),
    });
    const newtodo = await res.json();
    settodo([...todo, newtodo]);
  };

  const deletdata = async (id: number) => {
    await fetch("https://todo-laravel-backend.onrender.com/api/tasks/" + id, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });
    settodo(todo.filter((t) => t.id !== id));
  };

  const updatetodo = async (id: number, updatedFields: { title?: string; completed?: boolean }) => {
    const res = await fetch("https://todo-laravel-backend.onrender.com/api/tasks/" + id, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(updatedFields),
    });
    const updatedtodo = await res.json();
    settodo(todo.map((t) => (t.id === id ? updatedtodo : t)));
  };

  const handleEdit = (t: Todo) => {
    const newTitle = prompt("عدّلي نص المهمة:", t.title);
    if (newTitle && newTitle.trim() && newTitle !== t.title) {
      updatetodo(t.id, { title: newTitle.trim() });
    }
  };

  return (
    <main className={`min-h-screen w-full ${light ? "bg-gray-100 text-gray-800" : "bg-gray-900 text-white"}`}>
      <div
        className={`w-full h-64 bg-cover bg-center ${
          light
            ? "bg-[url('/todo-next-js-fronted/images/bg-desktop-light.jpg')]"
            : "bg-[url('/todo-next-js-fronted/images/bg-desktop-dark.jpg')]"
        }`}
      ></div>

      <div className="relative z-10 -mt-44 max-w-md mx-auto px-4 flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white py-3.5 tracking-[0.6em]">TODO</h1>
        <button className="cursor-pointer" onClick={() => setlight(!light)}>
          <img
            src={light ? '/todo-next-js-fronted/images/icon-moon.svg' : '/todo-next-js-fronted/images/icon-sun.svg'}
            alt={light ? 'Switch to dark mode' : 'Switch to light mode'}
          />
        </button>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const title = (form.elements.namedItem('title') as HTMLInputElement).value;
          if (!title.trim()) return;
          addtodo(title);
          form.reset();
        }}
        className="max-w-md mx-auto px-4 flex items-center"
      >
        <input
          type="text"
          name="title"
          placeholder="Add a new task"
          className={`w-full p-4 rounded-xl border-2 border-sky-500 outline-none placeholder:text-gray-400 transition-shadow duration-300 ${
            light
              ? "bg-white text-gray-800 shadow-[0_0_20px_rgba(56,189,248,0.45)]"
              : "bg-slate-800/90 text-white shadow-[0_0_25px_rgba(56,189,248,0.85),inset_0_0_12px_rgba(56,189,248,0.35)]"
          }`}
        />
      </form>

      <div className="max-w-md mx-auto px-4 mt-5">
        <ul
          className={`w-full min-h-[120px] px-4 py-2 rounded-xl border-2 border-sky-500 transition-shadow duration-300 ${
            light
              ? "bg-white text-gray-800 shadow-[0_0_20px_rgba(56,189,248,0.45)]"
              : "bg-slate-800/90 text-white shadow-[0_0_25px_rgba(56,189,248,0.85),inset_0_0_12px_rgba(56,189,248,0.35)]"
          }`}
        >
          {todo.length === 0 ? (
            <li className="text-center text-gray-400 py-8">No tasks yet. Add one above!</li>
          ) : (
            todo.map((t) => (
              <li key={t.id} className="flex justify-between items-center py-3 border-b border-gray-700 last:border-b-0">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={t.completed}
                    onChange={() => updatetodo(t.id, { completed: !t.completed })}
                    className="mr-3 cursor-pointer"
                  />
                  <span className={t.completed ? 'line-through text-gray-500' : ''}>{t.title}</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleEdit(t)}
                    className="text-blue-400 hover:text-blue-300 cursor-pointer text-xl"
                  >
                    <MdOutlineModeEditOutline />
                  </button>
                  <button
                    onClick={() => deletdata(t.id)}
                    className="text-red-500 hover:text-red-700 cursor-pointer"
                  >
                    <img src="/todo-next-js-fronted/images/icon-cross.svg" alt="Delete" />
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </main>
  );
};

export default Page;
