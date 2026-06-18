# Task Manager UI - Implementation Guide

## Overview
A beautiful, fully functional task management application built with Next.js, Tailwind CSS, and shadcn/ui components. The application provides complete CRUD (Create, Read, Update, Delete) operations for tasks with a clean, modern interface.

## Features

### ✨ Core Features
- **Create Tasks**: Add new tasks with title, description, and priority (1-5)
- **Read Tasks**: View all tasks in a responsive table format
- **Update Tasks**: Edit existing task details
- **Delete Tasks**: Remove tasks with confirmation dialog
- **Priority Levels**: Color-coded priority badges
  - 1: Very Low (Green)
  - 2: Low (Blue)
  - 3: Medium (Yellow)
  - 4: High (Orange)
  - 5: Very High (Red)

### 🎨 UI/UX Features
- Responsive design (mobile, tablet, desktop)
- Light and dark mode support
- Modal dialogs for add/edit/delete operations
- Form validation with error messages
- Loading states for all async operations
- Empty state message with call-to-action
- Smooth animations and transitions
- Accessible components (keyboard navigation, ARIA labels)

## Project Structure

```
components/
├── ui/
│   ├── button.tsx          # Base button component
│   ├── input.tsx           # Input field component
│   ├── label.tsx           # Form label component
│   ├── card.tsx            # Card container component
│   ├── badge.tsx           # Badge/tag component
│   ├── dialog.tsx          # Modal dialog component
│   └── table.tsx           # Table component
├── priority-badge.tsx      # Priority display component
├── task-form.tsx           # Add/Edit task form modal
└── task-manager.tsx        # Main task manager component

lib/
├── api/
│   └── tasks.ts            # Task API client
├── axios.ts                # Axios HTTP client configuration
├── csrf.ts                 # CSRF token handling
└── utils.ts                # Utility functions

app/
├── page.tsx                # Main page (uses TaskManager)
├── layout.tsx              # Root layout with theme provider
└── globals.css             # Global styles

public/                      # Static assets
```

## Component Details

### TaskManager (`components/task-manager.tsx`)
Main component that orchestrates all task operations.

**Features:**
- Fetches and displays all tasks on mount
- Handles add/edit/delete operations
- Manages modal states and form submission
- Shows loading and error states
- Real-time task list updates

**Props:** None (standalone component)

### TaskForm (`components/task-form.tsx`)
Modal form for creating and editing tasks.

**Props:**
- `isOpen: boolean` - Controls modal visibility
- `onClose: () => void` - Callback when modal closes
- `onSubmit: (task: Task) => Promise<void>` - Form submission handler
- `initialTask?: Task` - Task data for editing (optional)
- `isLoading?: boolean` - Loading state indicator

**Features:**
- Form validation with error messages
- Title field (required)
- Description field (required, multiline)
- Priority select (1-5)
- Auto-clears form after successful submission

### PriorityBadge (`components/priority-badge.tsx`)
Displays task priority with color coding.

**Props:**
- `priority: number` - Priority level (1-5)

### API Client (`lib/api/tasks.ts`)

**Exports:**
- `Task` interface with TypeScript typing
- `createTask(payload: Task)` - Create new task
- `getTasks()` - Fetch all tasks
- `updateTask(id: string, payload: Partial<Task>)` - Update task
- `deleteTask(id: string)` - Delete task

## API Endpoints Expected

The application expects the following API endpoints to be available:

```
GET    /tasks              # Fetch all tasks
POST   /tasks/new          # Create new task
PUT    /tasks/{id}         # Update task
DELETE /tasks/{id}         # Delete task
```

### Task Payload Format

```typescript
interface Task {
  _id?: string;
  title: string;
  description: string;
  priority: number;        // 1-5
  createdAt?: string;
  updatedAt?: string;
}
```

## Environment Setup

### Required Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001  # or your API server URL
```

The `NEXT_PUBLIC_` prefix makes this variable available in the browser.

## Getting Started

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Configure API endpoint:**
   - Create `.env.local` with your API URL
   - Ensure CORS is configured on backend

3. **Run development server:**
```bash
npm run dev
```

4. **Open browser:**
   - Visit `http://localhost:3000`

### Usage

#### Adding a Task
1. Click the "+ Add Task" button in the top right
2. Fill in task details:
   - **Title**: Task name (required)
   - **Description**: Task details (required)
   - **Priority**: Select 1-5 (1 = lowest, 5 = highest)
3. Click "Save Task"

#### Editing a Task
1. Find the task in the table
2. Click the "Edit" button
3. Modify the details
4. Click "Save Task"

#### Deleting a Task
1. Find the task in the table
2. Click the "Delete" button
3. Confirm deletion in the dialog

#### Viewing Tasks
- All tasks are displayed in the responsive table
- Priority is color-coded by level
- Empty state shown when no tasks exist

## Styling & Customization

### Colors (Tailwind)
- **Primary**: Slate/Blue
- **Destructive**: Red
- **Success**: Green
- **Warning**: Orange/Yellow

### Tailwind Configuration
The project uses Tailwind CSS v4 with:
- Custom color system using CSS variables
- Light and dark mode support
- Responsive breakpoints

To customize:
1. Edit `app/globals.css` for color variables
2. Update `tailwind.config.ts` for theme configuration

### Dark Mode
Dark mode is supported via `ThemeProvider` component and the `.dark` class on the root element.

## Accessibility

- ✓ Semantic HTML elements
- ✓ ARIA labels on interactive elements
- ✓ Keyboard navigation support
- ✓ Focus states on all interactive elements
- ✓ Color contrast compliant
- ✓ Screen reader friendly

## Error Handling

The application handles errors gracefully:
- API errors display user-friendly messages
- Failed submissions show validation errors
- Errors can be dismissed by clicking the X button
- Loading states prevent multiple submissions
- Failed requests can be retried

## Performance Considerations

- Lazy loading of components
- Optimized re-renders with React hooks
- Efficient API calls with proper caching
- Responsive table with horizontal scroll on mobile
- Smooth animations without performance impact

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Backend Integration

For a complete backend setup, ensure:

1. **API Server** runs on configured `NEXT_PUBLIC_API_URL`
2. **CORS** is configured to allow frontend domain
3. **CSRF Protection** if using Laravel/Sanctum (already configured in axios.ts)
4. **Database** stores tasks with proper schema

### Example Backend Response Format

```json
{
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Buy groceries",
      "description": "Milk, eggs, bread",
      "priority": 2,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

## Troubleshooting

### Tasks not loading
- Check if `NEXT_PUBLIC_API_URL` is set correctly
- Verify backend API is running
- Check browser console for CORS errors

### Buttons not working
- Ensure JavaScript is enabled
- Clear browser cache
- Check for TypeScript errors

### Styles not applied
- Verify Tailwind CSS is properly configured
- Check for conflicting CSS
- Ensure PostCSS is processing correctly

## Future Enhancements

Potential features to add:
- Task filtering/sorting
- Search functionality
- Due dates for tasks
- Task categories/tags
- Bulk operations
- Task completion status
- User authentication
- Task sharing/collaboration
- Activity history
- Export functionality

## Contributing

When modifying components:
1. Maintain component naming conventions
2. Keep components focused and reusable
3. Add TypeScript types for all props
4. Follow existing code style
5. Update documentation for new features

## License

This project is part of the Task Manager application.
