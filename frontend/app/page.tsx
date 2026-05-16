"use client"

import { useEffect, useState } from "react"

// Tipagem rigorosa para a resposta da API
interface ApiData {
  mensagem: string
  status: string
}

export default function Home() {
  const [data, setData] = useState<ApiData | null>(null)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    // Busca a URL da variável de ambiente, com um fallback de segurança
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

    fetch(`${apiUrl}/api/status`)
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error("Falha ao comunicar com a API")
        }
        return resposta.json()
      })
      .then((dados: ApiData) => setData(dados))
      .catch((err) => setErro(err.message))
  }, [])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50 text-gray-900">
      <h1 className="text-3xl font-bold mb-8">Desafio Docker Compose</h1>

      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md border border-gray-200">
        <h2 className="text-xl font-semibold mb-4 text-blue-600">
          Resposta da API Node:
        </h2>

        {/* Tratamento de Erro */}
        {erro && (
          <div className="bg-red-100 text-red-700 p-3 rounded-md">
            <strong>Erro:</strong> {erro}
            <p className="text-sm mt-2">
              Verifique se o container do backend está rodando e com a porta
              3000 exposta corretamente.
            </p>
          </div>
        )}

        {/* Estado de Carregamento */}
        {!data && !erro && (
          <div className="flex items-center space-x-2 text-gray-500">
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <p>Aguardando conexão com o backend...</p>
          </div>
        )}

        {/* Sucesso */}
        {data && (
          <div className="space-y-2 bg-green-50 p-4 rounded-md border border-green-200">
            <p>
              <strong>Status:</strong>{" "}
              <span className="text-green-600">{data.status}</span>
            </p>
            <p>
              <strong>Mensagem:</strong> {data.mensagem}
            </p>
          </div>
        )}
      </div>
    </main>
  )
}
