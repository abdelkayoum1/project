
import React, { useState } from 'react'
import './ProjectTasks.css';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
const initialTasks = [
  {
    id: 1,
    title: 'Creat Wireframes',
    description: 'Initial layout and structure for main page',
    status: 'To-do',
    priority: 'High',
    files: 8,
    date: 'Dec 12',
    members: ['A', 'S', 'M']
  },
  {
    id: 2,
    title: 'User Research Analysis',
    description: 'Initial layout and structure for main page',
    status: 'To-do',
    priority: 'Medium',
    files: 8,
    date: 'Dec 12',
    members: ['A', 'S', 'M']
  },
  {
    id: 3,
    title: 'Design System Updates',
    description: 'Update component library with new brand color',
    status: 'To-do',
    priority: 'Low',
    files: 8,
    date: 'Dec 12',
    members: ['A', 'M']
  },
  {
    id: 4,
    title: 'Chat Screen Prototyping',
    description: 'Create interactive prototype for Chat screen',
    status: 'In Progress',
    priority: 'High',
    files: 8,
    date: 'Dec 12',
    progress: 62,
    members: ['A', 'S', 'M']
  },
  {
    id: 5,
    title: 'Create Micro Interaction',
    description: 'Initial layout and structure for main page',
    status: 'In Progress',
    priority: 'Low',
    files: 8,
    date: 'Dec 12',
    progress: 32,
    members: ['A', 'S']
  },
  {
    id: 6,
    title: 'Mobile Responsiveness',
    description: 'Create interactive prototype for Chat screen',
    status: 'In Review',
    priority: 'High',
    files: 8,
    date: 'Dec 12',
    reviewer: 'Ali Hassan',
    members: ['A', 'S', 'M']
  },
  {
    id: 7,
    title: 'Accessibility Audit',
    description: 'Initial layout and structure for main page',
    status: 'In Review',
    priority: 'Low',
    files: 8,
    date: 'Dec 12',
    reviewer: 'Ali Hassan',
    members: ['A', 'M']
  },
  {
    id: 8,
    title: 'Login Screen',
    description: 'Create interactive prototype for Chat screen',
    status: 'Completed',
    priority: 'High',
    files: 8,
    date: 'Dec 12',
    members: ['A', 'S', 'M']
  },
  {
    id: 9,
    title: 'Survey',
    description: 'Initial layout and structure for main page',
    status: 'Completed',
    priority: 'Low',
    files: 8,
    date: 'Dec 12',
    members: ['A', 'S']
  }
]

const columns = [
  { title: 'To-do', color: 'todo' },
  { title: 'In Progress', color: 'progress' },
  { title: 'In Review', color: 'review' },
  { title: 'Completed Tasks', color: 'completed', status: 'Completed' }
]

const ProjectTasks = () => {

  const [tasks, setTasks] = useState(initialTasks)
  const [addingColumn, setAddingColumn] = useState(null)
  const [newTitle, setNewTitle] = useState('')

  const addTask = (status) => {
    if (!newTitle.trim()) return

    const newTask = {
      id: Date.now(),
      title: newTitle,
      description: 'Add task description',
      status,
      priority: 'Medium',
      files: 0,
      date: 'Dec 12',
      members: ['A']
    }

    setTasks(prev => [...prev, newTask])
    setNewTitle('')
    setAddingColumn(null)
  }

  const moveTask = (taskId, newStatus) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId
          ? { ...task, status: newStatus }
          : task
      )
    )
  }

  return (
    <>
    <div className="searchtaskall">
    <div className="searchtask">
      <div className="search">
        <i class="fa-solid fa-magnifying-glass"></i>
       <input   style={{border:"none",outline:'none',padding:'5px',background:'#ecebeb'}}type="text" placeholder='search' />

      
      </div>
       <select  className='select' name="" id="">


        <option value="">project1</option>
       </select>


        <select  className='select' name="" id="">


        <option value="">My Tasks</option>
       </select>
    </div>
    <div className="createtask">
      <Button  >Create Task</Button>
      <i class="fa-solid fa-plus"></i>
    </div>
    </div>
    <div className="tasks-board">

      {columns.map((column, index) => {

        const status = column.status || column.title

        const columnTasks = tasks.filter(
          task => task.status === status
        )

        return (

          <div className="task-column" key={column.title}>

            {/* Column Header */}

            <div className={`task-column-header ${column.color}`}>
              <span className="column-dot"></span>
              <strong>{column.title}</strong>

              <button className="column-menu">
                <i className="fa-solid fa-ellipsis-vertical"></i>
              </button>
            </div>

            {/* Add Task */}

            <div className="add-task-area">

              {addingColumn === status ? (

                <div className="add-task-form">
                  <input
                    autoFocus
                    placeholder="Task name..."
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') addTask(status)
                    }}
                  />

                  <button onClick={() => addTask(status)}>
                    Add
                  </button>

                  <button
                    className="cancel-add"
                    onClick={() => {
                      setAddingColumn(null)
                      setNewTitle('')
                    }}
                  >
                    Cancel
                  </button>
                </div>

              ) : (

                <button
                  className="add-task-button"
                  onClick={() => setAddingColumn(status)}
                >
                  Add Task <i className="fa-solid fa-plus"></i>
                </button>

              )}

            </div>

            {/* Task Cards */}

            <div className="task-list">

              {columnTasks.map(task => (

                <div className="task-card" key={task.id}>

                  <div className="task-card-heading">
                    <strong>{task.title}</strong>

                    <span className={`priority-tag ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </div>

                  <p className="task-description">
                    {task.description}
                  </p>

                  {/* Progress */}

                  {task.progress !== undefined && (
                    <div className="task-progress">
                      <div className="progress-label">
                        <span>Progress</span>
                        <span>{task.progress}%</span>
                      </div>

                      <div className="task-progress-track">
                        <div
                          style={{ width: `${task.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {/* Reviewer */}

                  {task.reviewer && (
                    <div className="task-reviewer">
                      <span className="reviewer-avatar">A</span>
                      <span>{task.reviewer}</span>
                      <small>Reviewer</small>
                    </div>
                  )}

                  {/* Task Footer */}

                  <div className="task-footer">

                    <div className="task-members">
                      {task.members.map((member, i) => (
                        <span key={i}>{member}</span>
                      ))}
                    </div>

                    <div className="task-meta">
                      <span>
                        {task.files}
                        <i className="fa-regular fa-file"></i>
                      </span>

                      <span>{task.date}</span>

                      <i className="fa-regular fa-calendar"></i>
                    </div>

                  </div>

                  {/* Move Task */}

                  <div className="task-move">
                    <select
                      value={task.status}
                      onChange={e => moveTask(task.id, e.target.value)}
                    >
                      <option value="To-do">To-do</option>
                      <option value="In Progress">In Progress</option>
                      <option value="In Review">In Review</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>

                </div>

              ))}

              {columnTasks.length === 0 && (
                <div className="empty-column">
                  No tasks yet
                </div>
              )}

            </div>

          </div>

        )
      })}

    </div>
    </>
  )
}

export default ProjectTasks
