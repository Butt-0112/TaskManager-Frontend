import React from 'react'
import { Badge } from './ui/badge'

interface PriorityBadgeProps {
  priority: number
  variant?: 'default' | 'secondary' | 'destructive' | 'outline'
}

const priorityLabels: Record<number, string> = {
  1: 'Very Low',
  2: 'Low',
  3: 'Medium',
  4: 'High',
  5: 'Very High',
}

const getPriorityVariant = (priority: number) => {
  return `priority${priority}` as any
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <Badge variant={getPriorityVariant(priority)}>
      {priorityLabels[priority] || 'Unknown'}
    </Badge>
  )
}
