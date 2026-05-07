'use client'

import { useQuery } from "@tanstack/react-query";
import { Header } from "./components/Header";

async function fetchUsers() {
  const res = await fetch("http://localhost:3001/health")
  return res.json()
}

export default function Home() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  })

  if (isLoading) return <div>Carregando...</div>

  if (isError) return <div>Erro ao carregar dados.</div>

  return (
    <main>
      <Header></Header>
      <h1>Usuários TanStack query</h1>
      <ul>
        {JSON.stringify(data)}
      </ul>
    </main>
  )
}