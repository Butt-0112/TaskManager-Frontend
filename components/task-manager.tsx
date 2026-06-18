'use client'

import React, { useState, useCallback, useEffect } from 'react'
import { Trash2, Edit, Plus, AlertCircle } from 'lucide-react'
import { Task, getTasks, createTask, updateTask, deleteTask, peekMostUrgent, fetchMostUrgent } from '@/lib/api/tasks'
import { Button } from './ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog'
import { TaskForm } from './task-form'
import { PriorityBadge } from './priority-badge'
import { getAuthUser, User } from '@/lib/api/auth'
import { useRouter } from "next/navigation"
import { useAuth } from '@/context'
export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [mostUrgent, setMostUrgent] = useState<Task | null>(null)
  const [tasksInProgress, setTasksInProgress] = useState<Task[]>([])
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isFormLoading, setIsFormLoading] = useState(false)
  const [isDeleteLoading, setIsDeleteLoading] = useState(false)
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null)
  const [error, setError] = useState<string | null>(null)
  const {user} = useAuth()
  const router = useRouter()
  const fetchTasks = useCallback(async (userId: number) => {
    try {
      setIsLoading(true)
      setError(null)
      const response = await getTasks(userId)
      const pending = response.data.filter((task: Task) => task.status === 'pending')
      setTasks(response.data || [])
      const mostUrgent = await peekMostUrgent(userId)
      setMostUrgent(mostUrgent)
    } catch (err) {
      console.error('Error fetching tasks:', err)
      setError('Failed to fetch tasks. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const fetchData = async (user:User) => {
      try {

       

        

        await fetchTasks(user.id)

      } catch (error) {


      }
    }
    if(user){

      fetchData(user)
    }
  }, [fetchTasks,user])

  useEffect(() => {
    setTasksInProgress(tasks.filter((task) => task.status === 'in_progress'))
  }, [tasks])
  const handleAddTask = () => {
    setSelectedTask(null)
    setIsFormOpen(true)
  }
  const handleTaskStart = async () => {
    if(user){

      const response = await fetchMostUrgent(user.id)
      setTasksInProgress(prev => [...prev, response.data])
      const mosturgent = await peekMostUrgent(user.id)
      setMostUrgent(mosturgent)
    }

  }
  const handleEditTask = (task: Task) => {
    setSelectedTask(task)
    setIsFormOpen(true)
  }

  const handleFormSubmit = async (taskData: Task) => {
    if(!user) return
    try {
      setIsFormLoading(true)
      setError(null)

      if (selectedTask && selectedTask.id) {
        // Update existing task
        await updateTask(selectedTask.id, taskData)
      } else {
        // Create new task
        await createTask({ ...taskData, user_id: user.id })
      }

      // Refresh tasks
      await fetchTasks(user.id)
      setIsFormOpen(false)
      setSelectedTask(null)
    } catch (err) {
      console.error('Error submitting task:', err)
      setError('Failed to save task. Please try again.')
    } finally {
      setIsFormLoading(false)
    }
  }

  const handleDeleteClick = (task: Task) => {
    setTaskToDelete(task)
    setIsDeleteDialogOpen(true)
  }

  const handleConfirmDelete = async () => {
    if (!taskToDelete || !taskToDelete.id || !user) return

    try {
      setIsDeleteLoading(true)
      setError(null)
      await deleteTask(taskToDelete.id, user.id)
      await fetchTasks(user?.id)
      setIsDeleteDialogOpen(false)
      setTaskToDelete(null)
    } catch (err) {
      console.error('Error deleting task:', err)
      setError('Failed to delete task. Please try again.')
    } finally {
      setIsDeleteLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Task Manager</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Manage your tasks efficiently
          </p>
        </div>
        <Button onClick={handleAddTask} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Task
        </Button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
          <AlertCircle className="h-5 w-5" />
          <p>{error}</p>
          <button
            onClick={() => setError(null)}
            className="ml-auto text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-200"
          >
            ✕
          </button>
        </div>
      )}

      {/* Tasks Table */}
      <Card>
        {mostUrgent?.id &&
          <Card>
            <CardHeader >
              <CardTitle className='flex justify-between items-center' >
                Next Up
              <Button className='' onClick={() => handleTaskStart()}>Start Task</Button>
              </CardTitle>


            </CardHeader>
            <CardContent>
              <Card>
                <CardHeader>
                  <CardTitle>{mostUrgent.title}</CardTitle>
                </CardHeader>
                <CardContent>{mostUrgent.description}</CardContent>
              </Card>
            </CardContent>
          </Card>
        }
        <CardHeader>
          <CardTitle>Tasks ({tasks.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <p className="text-gray-500">Loading tasks...</p>
            </div>
          ) : tasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <p className="mb-4 text-gray-500">No tasks yet</p>
              <Button onClick={handleAddTask} variant="outline" className="gap-2">
                <Plus className="h-4 w-4" />
                Create your first task
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead className="hidden md:table-cell">
                      Description
                    </TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tasks.map((task) => (
                    <TableRow key={task.id}>
                      <TableCell className="font-semibold">
                        {task.title}
                      </TableCell>
                      <TableCell className="hidden max-w-xs truncate text-gray-600 dark:text-gray-400 md:table-cell">
                        {task.description}
                      </TableCell>
                      <TableCell>
                        <PriorityBadge priority={task.priority} />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditTask(task)}
                            className="gap-2"
                          >
                            <Edit className="h-4 w-4" />
                            <span className="hidden sm:inline">Edit</span>
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteClick(task)}
                            className="gap-2"
                          >
                            <Trash2 className="h-4 w-4" />
                            <span className="hidden sm:inline">Delete</span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
        <CardFooter className='w-full'>
          <Card className='w-full'>
            <CardHeader>

              <CardTitle>In Progress ({tasksInProgress.length})</CardTitle>
            </CardHeader>
            {
              tasksInProgress.length ?
                tasksInProgress.map((task) => (
                  <Card key={task.id}>
                    <CardHeader>

                      <CardTitle>{task.title}</CardTitle>
                    </CardHeader>
                    <CardContent>{task.description}</CardContent>
                  </Card>
                ))
                :
                <p className="mb-4 text-center text-gray-500">No tasks in progress yet</p>

            }
          </Card>
        </CardFooter>
      </Card>

      {/* Task Form Dialog */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false)
          setSelectedTask(null)
        }}
        onSubmit={handleFormSubmit}
        initialTask={selectedTask || undefined}
        isLoading={isFormLoading}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Task</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete the task "{taskToDelete?.title}"?
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDeleteDialogOpen(false)}
              disabled={isDeleteLoading}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmDelete}
              disabled={isDeleteLoading}
            >
              {isDeleteLoading ? 'Deleting...' : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
