'use client'

import { useState } from 'react';
import type { KanbanColumnStatus } from './TaskCard';

const STATUS_LABELS: Record<KanbanColumnStatus, string> = {
  TODO: 'A fazer',
  IN_PROGRESS: 'Em andamento',
  DONE: 'Concluído',
};

interface MoveTaskModalProps {
  fromStatus: KanbanColumnStatus;
  toStatus: KanbanColumnStatus;
  onCancel: () => void;
  onConfirm: (comment: string) => void;
  isPending: boolean;
}

export default function MoveTaskModal({
  fromStatus,
  toStatus,
  onCancel,
  onConfirm,
  isPending,
}: MoveTaskModalProps) {
  const [comment, setComment] = useState('');

  function handleConfirm() {
    const trimmed = comment.trim();
    if (!trimmed) return;
    onConfirm(trimmed);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="move-task-title"
    >
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 max-w-md w-full p-8 space-y-6">
        <h2 id="move-task-title" className="text-xl font-bold text-gray-900">
          Mover tarefa
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-gray-700">
          <span className="px-3 py-1.5 rounded-lg bg-gray-100">{STATUS_LABELS[fromStatus]}</span>
          <span className="text-gray-400" aria-hidden="true">
            →
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-800">{STATUS_LABELS[toStatus]}</span>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="move-task-comment"
            className="flex items-center gap-1 text-sm font-semibold text-gray-700 uppercase tracking-wider"
          >
            <span>Adicione um comentário</span>
            <span className="text-red-500" aria-hidden="true">
              *
            </span>
          </label>
          <textarea
            id="move-task-comment"
            rows={4}
            required
            placeholder="Descreva o motivo dessa mudança"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            disabled={isPending}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all placeholder:text-gray-400 resize-none disabled:opacity-60"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={isPending}
            className="px-6 py-2.5 text-gray-600 font-bold hover:text-gray-900 transition-colors uppercase text-sm tracking-widest disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isPending || !comment.trim()}
            className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 active:scale-[0.98] transition-all shadow-lg shadow-indigo-200 uppercase text-sm tracking-widest disabled:opacity-50 disabled:pointer-events-none"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}
