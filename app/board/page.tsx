'use client'

import { closestCenter, DndContext, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { useQuery } from "@tanstack/react-query";
import Image from 'next/image';
import Link from "next/link";
import TaskCard from "../components/TaskCard";

interface Task {
  id: string;
  title: string;
  description: string;
  createdAt: string;
}

type TasksData = {
  TODO: Task[];
  IN_PROGRESS: Task[];
  DONE: Task[];
};

async function fetchTasks(): Promise<TasksData> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tasks/kanban`)
  return res.json()
}

export default function Board() {
  const { data: tasks, isLoading, isError } = useQuery<TasksData>({
    queryKey: ['kanban'],
    queryFn: fetchTasks,
  });

  const todoTasks = tasks?.TODO || [];
  const inProgressTasks = tasks?.IN_PROGRESS || [];
  const doneTasks = tasks?.DONE || [];

  const totalTasks = todoTasks.length + inProgressTasks.length + doneTasks.length

  const sensors = useSensors(useSensor(PointerSensor));

  async function handleDragEnd(event: any) {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const taskId = active.id
    const newStatus = over.id

    console.log({ taskId, newStatus })
  }


  return <main className="max-w-7xl mx-auto p-8">
    {/*  Page Title */}
    <div className="mb-8">
      <h2 className="text-3xl font-bold text-gray-900">Board de Tarefas</h2>
      <p className="text-gray-500 mt-1">{totalTasks} card{totalTasks && 's'} no total</p>
    </div>

    {/*  Kanban Board Grid */}
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">

        {/*  Coluna: A Fazer */}
        <section id="TODO" className="bg-gray-100 p-4 rounded-xl min-h-[500px]">
          <div className="flex items-center justify-between mb-4 px-1">
            <h3 className="font-semibold text-gray-700 uppercase text-sm tracking-wider">A fazer</h3>
            <span className="bg-gray-200 text-gray-600 text-xs font-bold px-2.5 py-0.5 rounded-full">{todoTasks.length}</span>
          </div>

          <div className="space-y-4">
            {todoTasks.map(({ id, title, description, createdAt }) => (
              <TaskCard key={id} title={title} description={description} date={new Date(createdAt)} />
            ))}

            {/* Botão Adicionar */}
            <Link
              href="new-card"
              className="w-full py-2 flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-indigo-400 hover:text-indigo-500 transition-all font-medium text-sm">
              <Image src="plus-simple.svg" alt="" className="w-4 h-4" width={0} height={0} />
              Adicionar card
            </Link>
          </div>
        </section>

        {/* Coluna: Em Andamento */}
        <section id="IN_PROGRESS" className="bg-gray-100 p-4 rounded-xl min-h-125">
          <div className="flex items-center justify-between mb-4 px-1">
            <h3 className="font-semibold text-gray-700 uppercase text-sm tracking-wider">Em andamento</h3>
            <span className="bg-indigo-200 text-indigo-700 text-xs font-bold px-2.5 py-0.5 rounded-full">{inProgressTasks.length}</span>
          </div>

          <div className="space-y-4">
            {inProgressTasks.map(({ id, title, description, createdAt }) => (
              <TaskCard key={id} title={title} description={description} date={new Date(createdAt)} />
            ))}
          </div>
        </section>

        {/* Coluna: Concluído */}
        <section id="DONE" className="bg-gray-100 p-4 rounded-xl min-h-125">
          <div className="flex items-center justify-between mb-4 px-1">
            <h3 className="font-semibold text-gray-700 uppercase text-sm tracking-wider">Concluído</h3>
            <span className="bg-green-200 text-green-700 text-xs font-bold px-2.5 py-0.5 rounded-full">{doneTasks.length}</span>
          </div>

          <div className="space-y-4">
            {doneTasks.map(({ id, title, description, createdAt }) => (
              <TaskCard key={id} title={title} description={description} date={new Date(createdAt)} />
            ))}
          </div>
        </section>
      </div>
    </DndContext>
  </main>
}