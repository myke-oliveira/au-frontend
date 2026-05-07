'use client'

import { useQuery } from "@tanstack/react-query";
import { Header } from "../components/Header";

interface Dashboard {
  total: number,
  TODO: number,
  IN_PROGRESS: number,
  DONE: number,
  concludedPercentage: number
}

async function fetchDashboard(): Promise<Dashboard> {
  const res = await fetch("http://localhost:3001/tasks/dashboard")
  return res.json()
}

export default function Dashboard() {
  const { data: dashboardTasks, isLoading, isError } = useQuery<Dashboard>({
    queryKey: ['dashboard'],
    queryFn: fetchDashboard
  });

  let todoPercentage = 0;
  let inProgressPercentage = 0;

  if (dashboardTasks?.TODO) {
    todoPercentage = (dashboardTasks?.TODO ?? 0) / dashboardTasks.total * 100
    inProgressPercentage = (dashboardTasks?.IN_PROGRESS ?? 0) / dashboardTasks.total * 100
  }

  return <>
    <Header />
    <main className="max-w-7xl mx-auto py-10 px-6 space-y-8">

      {/* Título da Seção */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-500">Visão geral do progresso do board</p>
      </div>

      {/* Primeira Linha: Cards de Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/*  Total  */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <img src="total.svg" alt="" className="w-8 h-8 mb-4" />
          <span className="text-4xl font-bold text-gray-900">{dashboardTasks?.total}</span>
          <h3 className="text-sm font-semibold text-gray-500 uppercase mt-1">Total de Cards</h3>
          <p className="text-xs text-gray-400">No board</p>
        </div>
        {/*  A Fazer  */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <img src="todo.svg" alt="" className="w-8 h-8 mb-4" />
          <span className="text-4xl font-bold text-gray-900">{dashboardTasks?.TODO}</span>
          <h3 className="text-sm font-semibold text-gray-500 uppercase mt-1">A Fazer</h3>
          <p className="text-xs text-gray-400">Aguardando início</p>
        </div>
        {/*  Em Andamento  */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm border-l-4 border-l-indigo-500">
          <img src="progress.svg" alt="" className="w-8 h-8 mb-4 text-indigo-500" />
          <span className="text-4xl font-bold text-gray-900">{dashboardTasks?.IN_PROGRESS}</span>
          <h3 className="text-sm font-semibold text-gray-500 uppercase mt-1">Em Andamento</h3>
          <p className="text-xs text-gray-400">Em progresso</p>
        </div>
        {/*  Concluídos  */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm border-l-4 border-l-green-500">
          <img src="done.svg" alt="" className="w-8 h-8 mb-4 text-green-500" />
          <span className="text-4xl font-bold text-gray-900">{dashboardTasks?.DONE}</span>
          <h3 className="text-sm font-semibold text-gray-500 uppercase mt-1">Concluídos</h3>
          <p className="text-xs text-gray-400">{dashboardTasks?.concludedPercentage}% do total</p>
        </div>
      </div>

      {/* Segunda Linha: Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico Setores */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <img src="chart.svg" alt="" className="w-5 h-5 opacity-60" />
            <h3 className="font-bold text-gray-700">Distribuição por status</h3>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-48 h-48">
              <canvas id="chartSetores"></canvas>
            </div>
            <div className="flex-1 space-y-3 w-full">
              <div className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                <div className="flex items-center gap-2 text-sm font-medium"><span
                  className="w-3 h-3 rounded-full bg-gray-300"></span> A Fazer</div>
                <span className="font-bold">{dashboardTasks?.TODO} ({todoPercentage.toFixed(2)}%)</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-indigo-50">
                <div className="flex items-center gap-2 text-sm font-medium"><span
                  className="w-3 h-3 rounded-full bg-indigo-500"></span> Em Andamento</div>
                <span className="font-bold text-indigo-700">2 ({inProgressPercentage.toFixed(2)}%)</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-green-50">
                <div className="flex items-center gap-2 text-sm font-medium"><span
                  className="w-3 h-3 rounded-full bg-green-500"></span> Concluído</div>
                <span className="font-bold text-green-700">2 ({dashboardTasks?.concludedPercentage.toFixed(2) ?? 0}%)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Gráfico Coluna */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <img src="chart.svg" alt="" className="w-5 h-5 opacity-60" />
            <h3 className="font-bold text-gray-700">Cards por coluna</h3>
          </div>
          <div className="h-48">
            <canvas id="chartColunas"></canvas>
          </div>
        </div>
      </div>

      {/* Terceira Linha: Taxa de Conclusão */}
      <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800">Taxa de conclusão</h3>
          <span className="text-3xl font-black text-indigo-600">{dashboardTasks?.concludedPercentage.toFixed(0)}%</span>
        </div>
        {/* Progress Bar */}
        <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden mb-3">
          <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${dashboardTasks?.concludedPercentage.toFixed(0)}%` }}></div>
        </div>
        <div className="flex justify-between text-sm font-bold text-gray-400 uppercase tracking-widest">
          <span>{dashboardTasks?.DONE} concluído{(dashboardTasks?.DONE ?? 0) > 1 && 's'}</span>
          <span>{dashboardTasks?.total} total</span>
        </div>
      </div>

      {/* Quarta Linha: Cards Recentes */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-800">Cards recentes</h3>
          <a href="#" className="flex items-center gap-1 text-indigo-600 font-semibold text-sm hover:underline">
            Ver todos
            <img src="arrow-right.svg" alt="" className="w-4 h-4" />
          </a>
        </div>
        <div className="p-6 flex items-center justify-between bg-indigo-50/30">
          <div>
            <h4 className="font-bold text-gray-900">Refatoração Backend PHP</h4>
            <p className="text-sm text-gray-500">Migrar queries SQL puras para o Eloquent ORM.</p>
          </div>
          <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full">EM ANDAMENTO</span>
        </div>
      </div>
    </main >
  </>
}