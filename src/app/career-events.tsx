"use client"

import { useQuery } from "@tanstack/react-query"
import { client } from "@/lib/client"

export default function CareerEventsPage() {
  const { data, isPending, error } = useQuery({
    queryKey: ["career-events"],
    queryFn: async () => {
      const res = await client.careerEvent.getAll.$get()
      if (!res.ok) throw new Error("Failed to fetch career events")
      return await res.json()
    },
  })

  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-950 via-sky-900 to-blue-950">
      <h2 className="text-4xl font-bold text-white mb-4">Career Events</h2>
      {isPending && <p className="text-zinc-200">Loading...</p>}
      {error && <p className="text-red-400">Error: {error.message}</p>}
      {data && Array.isArray(data) && data.length === 0 && (
        <p className="text-zinc-200">No career events found.</p>
      )}
      {data && Array.isArray(data) && data.length > 0 && (
        <ul className="space-y-4 w-full max-w-xl">
          {data.map((event: any) => (
            <li key={event.id} className="bg-black/20 rounded-md p-4 text-zinc-100">
              <div className="font-semibold text-lg">{event.title}</div>
              <div className="text-sm text-zinc-300">{event.organization}</div>
              <div className="text-xs text-zinc-400">{event.type} | {event.startDate}</div>
              <div className="mt-2 text-zinc-200">{event.description}</div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
