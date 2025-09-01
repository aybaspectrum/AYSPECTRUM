"use client"

import { useQuery } from "@tanstack/react-query"
import { client } from "@/lib/client"

export const UserProfile = () => {
  const { data, isPending, error } = useQuery({
    queryKey: ["user-profile"],
    queryFn: async () => {
      const res = await client.user.getProfile.$get()
      if (!res.ok) throw new Error("Failed to fetch user profile")
      return await res.json()
    },
  })

  if (isPending) return <p className="text-[#ececf399]">Loading profile...</p>
  if (error) return <p className="text-red-400">Error: {error.message}</p>
  if (!data) return <p className="text-[#ececf399]">No profile found.</p>
  if ('error' in data) return <p className="text-red-400">Error: {data.error}</p>;

  return (
    <div className="w-full max-w-md bg-black/15 px-8 py-6 rounded-md text-zinc-100/75 space-y-2">
      <h2 className="text-xl font-bold mb-2">User Profile</h2>
      <div className="space-y-1">
        <div><b>ID:</b> {data.id}</div>
        <div><b>Name:</b> {data.name}</div>
        <div><b>Email:</b> {data.email}</div>
        <div><b>Onboarding Completed:</b> {data.onboardingCompleted ? "Yes" : "No"}</div>
        <div><b>Consent Granted:</b> {data.consentGranted ? "Yes" : "No"}</div>
        <div><b>Created At:</b> {data.createdAt}</div>
      </div>
    </div>
  )
}
