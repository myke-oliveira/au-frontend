'use client'


import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathName = usePathname()

  function getClassName(path: string) {
    const activeClassName = "flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 font-medium rounded-lg hover:bg-indigo-100 transition-colors";
    const inactivaClassName = "flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
    return pathName === path ? activeClassName : inactivaClassName;

  }
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {/* Logotipo SVG */}
        <div className="w-10 h-10">
          <Image src="logo.svg" alt="Logo" className="w-full h-full" width={0} height={0} />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-indigo-900">Academia do Universitário</h1>
      </div>

      <nav className="flex items-center gap-4">
        <Link href="board"
          className={getClassName("/board")}>
          <Image src="board.svg" alt="" className="w-5 h-5" width={0} height={0} />
          <span>Board</span>
        </Link>
        <Link href="new-card"
          className={getClassName("/new-card")}>
          <Image src="plus.svg" alt="" className="w-5 h-5" width={0} height={0} />
          <span>Novo Card</span>
        </Link>
        <Link href="dashboard"
          className={getClassName("/dashboard")}>
          <Image src="dashboard.svg" alt="" className="w-5 h-5" width={0} height={0} />
          <span>Dashboard</span>
        </Link>
      </nav>
    </header>
  )
}