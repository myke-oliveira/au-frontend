'use client'

import {
  closestCenter,
  DndContext,
  type DragEndEvent,
  PointerSensor,
  useDroppable,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { toast } from 'sonner';
import MoveTaskModal from '../components/MoveTaskModal';
import TaskCard, { type KanbanColumnStatus } from '../components/TaskCard';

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

const COLUMN_IDS: KanbanColumnStatus[] = ['TODO', 'IN_PROGRESS', 'DONE'];

function isKanbanColumnStatus(id: string | number): id is KanbanColumnStatus {
  return COLUMN_IDS.includes(id as KanbanColumnStatus);
}

async function fetchTasks(): Promise<TasksData> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tasks/kanban`);
  return res.json();
}

function KanbanColumn({
  status,
  title,
  countBadgeClass,
  count,
  children,
}: {
  status: KanbanColumnStatus;
  title: string;
  countBadgeClass: string;
  count: number;
  children: ReactNode;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <section className="bg-gray-100 p-4 rounded-xl min-h-[500px]">
      <div className="flex items-center justify-between mb-4 px-1">
        <h3 className="font-semibold text-gray-700 uppercase text-sm tracking-wider">{title}</h3>
        <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${countBadgeClass}`}>{count}</span>
      </div>

      <div
        ref={setNodeRef}
        className={`space-y-4 min-h-[120px] rounded-lg p-1 -m-1 transition-colors ${
          isOver ? 'bg-indigo-50/90 ring-2 ring-indigo-300 ring-dashed' : ''
        }`}
      >
        {children}
      </div>
    </section>
  );
}

type PendingMove = {
  taskId: string;
  fromStatus: KanbanColumnStatus;
  toStatus: KanbanColumnStatus;
};

export default function Board() {
  const queryClient = useQueryClient();
  const refetchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { data: tasks } = useQuery<TasksData>({
    queryKey: ['kanban'],
    queryFn: fetchTasks,
  });

  const [pendingMove, setPendingMove] = useState<PendingMove | null>(null);

  const todoTasks = tasks?.TODO || [];
  const inProgressTasks = tasks?.IN_PROGRESS || [];
  const doneTasks = tasks?.DONE || [];

  const totalTasks = todoTasks.length + inProgressTasks.length + doneTasks.length;

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
  );

  const moveTaskMutation = useMutation({
    mutationFn: async ({
      taskId,
      status,
      comment,
    }: {
      taskId: string;
      status: KanbanColumnStatus;
      comment: string;
    }) => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tasks/${taskId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, comment }),
      });
      if (!res.ok) {
        throw new Error(await res.text().catch(() => `HTTP ${res.status}`));
      }
    },
    onSuccess: () => {
      toast.success('Tarefa movida com sucesso!');
      setPendingMove(null);
      if (refetchTimeoutRef.current) clearTimeout(refetchTimeoutRef.current);
      refetchTimeoutRef.current = setTimeout(() => {
        void queryClient.refetchQueries({ queryKey: ['kanban'] });
        refetchTimeoutRef.current = null;
      }, 3000);
    },
    onError: () => {
      toast.error('Não foi possível mover a tarefa.');
    },
  });

  useEffect(() => {
    return () => {
      if (refetchTimeoutRef.current) clearTimeout(refetchTimeoutRef.current);
    };
  }, []);

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || !isKanbanColumnStatus(over.id)) return;

    const fromStatus = active.data.current?.columnStatus as KanbanColumnStatus | undefined;
    const toStatus = over.id;

    if (!fromStatus || fromStatus === toStatus) return;

    setPendingMove({
      taskId: String(active.id),
      fromStatus,
      toStatus,
    });
  }

  function handleConfirmMove(comment: string) {
    if (!pendingMove) return;
    moveTaskMutation.mutate({
      taskId: pendingMove.taskId,
      status: pendingMove.toStatus,
      comment,
    });
  }

  return (
    <main className="max-w-7xl mx-auto p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Board de Tarefas</h2>
        <p className="text-gray-500 mt-1">
          {totalTasks} card{totalTasks !== 1 ? 's' : ''} no total
        </p>
      </div>

      {pendingMove ? (
        <MoveTaskModal
          key={`${pendingMove.taskId}-${pendingMove.fromStatus}-${pendingMove.toStatus}`}
          fromStatus={pendingMove.fromStatus}
          toStatus={pendingMove.toStatus}
          onCancel={() => setPendingMove(null)}
          onConfirm={handleConfirmMove}
          isPending={moveTaskMutation.isPending}
        />
      ) : null}

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <KanbanColumn status="TODO" title="A fazer" countBadgeClass="bg-gray-200 text-gray-600" count={todoTasks.length}>
            {todoTasks.map(({ id, title, description, createdAt }) => (
              <TaskCard
                key={id}
                id={id}
                columnStatus="TODO"
                title={title}
                description={description}
                date={new Date(createdAt)}
              />
            ))}

            <Link
              href="new-card"
              className="w-full py-2 flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-indigo-400 hover:text-indigo-500 transition-all font-medium text-sm"
            >
              <Image src="plus-simple.svg" alt="" className="w-4 h-4" width={0} height={0} />
              Adicionar card
            </Link>
          </KanbanColumn>

          <KanbanColumn
            status="IN_PROGRESS"
            title="Em andamento"
            countBadgeClass="bg-indigo-200 text-indigo-700"
            count={inProgressTasks.length}
          >
            {inProgressTasks.map(({ id, title, description, createdAt }) => (
              <TaskCard
                key={id}
                id={id}
                columnStatus="IN_PROGRESS"
                title={title}
                description={description}
                date={new Date(createdAt)}
              />
            ))}
          </KanbanColumn>

          <KanbanColumn
            status="DONE"
            title="Concluído"
            countBadgeClass="bg-green-200 text-green-700"
            count={doneTasks.length}
          >
            {doneTasks.map(({ id, title, description, createdAt }) => (
              <TaskCard
                key={id}
                id={id}
                columnStatus="DONE"
                title={title}
                description={description}
                date={new Date(createdAt)}
              />
            ))}
          </KanbanColumn>
        </div>
      </DndContext>
    </main>
  );
}
