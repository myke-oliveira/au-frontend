'use client'

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

export default function NewCard() {
  const [descriptionInput, setDescriptionInput] = useState('')
  const maxLength = 500

  async function handleSubmit(formData: FormData) {

    const data = {
      title: formData.get('title'),
      description: formData.get('description')
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-type': 'application/json' },
      body: JSON.stringify(data)
    })

    if (response.ok) {
      toast.success("Tarefa criada com sucesso!")
    } else {
      toast.error("Não foi possível criar a tarefa!")
    }
  }

  return <main className="max-w-3xl mx-auto py-12 px-6">

    <div className="relative mb-10">
      <Link href="board"
        className="lg:absolute lg:-left-16 lg:top-1 p-2 text-gray-400 hover:text-indigo-600 transition-colors"
        title="Voltar ao board">
        <Image src="arrow-left.svg" alt="Voltar" className="w-6 h-6" width={0} height={0} />
      </Link>

      <h2 className="text-3xl font-bold text-gray-900 leading-tight">Criar novo card</h2>
      <p className="text-gray-500 text-lg">Preencha as informações abaixo</p>
    </div>

    <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 flex gap-4 mb-8">
      <div className="shrink-0 w-6 h-6 mt-0.5">
        <Image src="board.svg" alt="Info" className="w-full h-full text-blue-600" width={0} height={0} />
      </div>
      <div>
        <h4 className="font-bold text-blue-900 text-sm uppercase tracking-wide">Status inicial: A Fazer</h4>
        <p className="text-blue-800 text-sm mt-1 leading-relaxed">
          Todo card novo é criado automaticamente na coluna <span className="font-semibold">&apos;A fazer&apos;</span>. Você
          pode movê-lo depois.
        </p>
      </div>
    </div>

    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <form action={handleSubmit} className="p-8 space-y-8">

        <div className="space-y-2">
          <label htmlFor="titulo"
            className="flex items-center gap-2 text-sm font-semibold text-gray-700 uppercase tracking-wider">
            <Image src="title-icon.svg" alt="" className="w-4 h-4 opacity-60" width={0} height={0} />
            <span>Título</span>
            <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input type="text" id="titulo" name="title" required placeholder="Ex: Revisão de Estrutura de Dados"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all placeholder:text-gray-400"
          />
        </div>

        <div className="space-y-2 relative">
          <label htmlFor="descricao"
            className="flex items-center gap-2 text-sm font-semibold text-gray-700 uppercase tracking-wider">
            <Image src="description-icon.svg" alt="" className="w-4 h-4 opacity-60" width={0} height={0} />
            <span>Descrição</span>
            <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <textarea id="descricao" required rows={5}
            placeholder="Descreva detalhadamente o que precisa ser feito..."
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all placeholder:text-gray-400 resize-none"
            maxLength={maxLength}
            name="description"
            onChange={e => setDescriptionInput(e.target.value)}
          ></textarea>
          <div className="flex justify-end">
            <span className="text-xs font-medium text-gray-400">{descriptionInput.length} / {maxLength} caracteres</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-gray-100">
          <Link href="board" type="button"
            className="px-6 py-2.5 text-gray-500 font-bold hover:text-red-500 transition-colors uppercase text-sm tracking-widest">
            Cancelar
          </Link>

          <button type="submit"
            className="flex items-center gap-3 px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 active:transform active:scale-95 transition-all shadow-lg shadow-indigo-200 uppercase text-sm tracking-widest">
            <Image src="board.svg" alt="" className="w-5 h-5" width={0} height={0} />
            Criar card
          </button>
        </div>

      </form>
    </div>
  </main>
}