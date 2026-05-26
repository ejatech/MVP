import { createClient } from '@/lib/supabase/server'

export default async function Home() {
  const supabase = await createClient()
  const { data, error } = await supabase.from('tenants').select('*')

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">GastroSaaS</h1>
      {error ? (
        <p className="text-red-500">Erro: {error.message}</p>
      ) : (
        <p className="text-green-500">Supabase conectado!</p>
      )}
    </main>
  )
}