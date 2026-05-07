'use client'

import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';

export type KanbanColumnStatus = 'TODO' | 'IN_PROGRESS' | 'DONE';

interface PropsInterface {
  id: string;
  columnStatus: KanbanColumnStatus;
  title: string;
  description: string;
  date: Date;
}

export default function TaskCard({ id, columnStatus, title, description, date }: PropsInterface) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id,
    data: { columnStatus },
  });

  const style = transform
    ? { transform: CSS.Translate.toString(transform) }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing touch-none ${
        isDragging ? 'opacity-60 ring-2 ring-indigo-400 z-10' : ''
      }`}
    >
      <h4 className="font-bold text-gray-800 mb-2">{title}</h4>
      <p className="text-gray-600 text-sm mb-4">{description}</p>
      <div className="flex items-center text-xs text-gray-400 font-medium">
        {date.toLocaleDateString()}
      </div>
    </div>
  );
}
