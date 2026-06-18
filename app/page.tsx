'use client'
import { TaskManager } from "@/components/task-manager"
import { Button } from "@/components/ui/button" 
import { useAuth } from "@/context/index"
 
export default function Page() {
  const {logout,user} = useAuth()
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 px-4 dark:from-slate-950 dark:to-slate-900 sm:px-8">
      {user && <div className="flex justify-between items-center w-full py-8">
         <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">Welcome, {user.name}</h3>
      <Button onClick={logout}>Logout</Button>
        </div>}
      <div className="mx-auto max-w-6xl">
        <TaskManager />
      </div>
    </div>
  )
}
