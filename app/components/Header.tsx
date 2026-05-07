import Link from "next/link";

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {/* Logotipo SVG */}
        <div className="w-10 h-10">
          <img src="logo.svg" alt="Logo" className="w-full h-full" />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-indigo-900">Academia do Universitário</h1>
      </div>

      <nav className="flex items-center gap-4">
        <Link href="board"
          className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 font-medium rounded-lg hover:bg-indigo-100 transition-colors">
          <img src="board.svg" alt="" className="w-5 h-5" />
          <span>Board</span>
        </Link>
        <Link href="new-card"
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
          <img src="plus.svg" alt="" className="w-5 h-5" />
          <span>Novo Card</span>
        </Link>
        <Link href="dashboard"
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
          <img src="dashboard.svg" alt="" className="w-5 h-5" />
          <span>Dashboard</span>
        </Link>
      </nav>
    </header>
  )
}