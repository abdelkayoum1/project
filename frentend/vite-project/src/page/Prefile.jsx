
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../utilite/navbar'
import {
  FaCalendarAlt,
  FaCog,
  FaClock,
  FaClipboardList,
  FaFilePdf,
  FaDownload,
  FaCheckCircle
} from 'react-icons/fa'
import './Prefile.css'

const profileTasks = [
  { id: 1, name: 'Create user interface', status: 'todo', progress: 12 },
  { id: 2, name: 'Create Wireframes', status: 'todo', progress: 6 },
  { id: 3, name: 'Create user flow', status: 'todo', progress: 0 },
  { id: 4, name: 'Design login screen', status: 'todo', progress: 0 },
  { id: 5, name: 'Update design system', status: 'done', progress: 100 },
  { id: 6, name: 'Create information architecture', status: 'done', progress: 100 },
  { id: 7, name: 'Make survey', status: 'done', progress: 100 },
  { id: 8, name: 'Create Wireframes', status: 'done', progress: 100 },
  { id: 9, name: 'Create Wireframes', status: 'done', progress: 100 }
]

const profileFiles = Array.from({ length: 9 }, (_, index) => ({
  id: index + 1,
  name: 'Design mockups',
  owner: 'Ahmed Hassan',
  size: '6.4 MB',
  time: '1h ago'
}))

const activities = [
  'Completed task User Research Analysis',
  'Updated Design System Updates',
  'Joined meeting Sprint Planning Meeting',
  'Commented on Dashboard Layout Design'
]

const Profile = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('Overview')

  const [profile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('collabspace-profile')) || {
        fullName: 'Mohamed Salah',
        jobTitle: 'UI/UX Designer',
        email: 'Admin@Example.com',
        phone: '+20 (123) 456-9878',
        availability: 'Available',
        experience: '6 Years',
        currentTeam: 'CollabSpace – Web Platform',
        about: 'Experienced UI/UX Designer with over 5 years of experience in creating user-centered digital experiences. Passionate about design systems, accessibility, and leading creative teams to deliver exceptional products. Strong background in user research, wireframing, prototyping, and front-end development.'
      }
    } catch {
      return {
        fullName: 'Mohamed Salah',
        jobTitle: 'UI/UX Designer',
        email: 'Admin@Example.com',
        phone: '+20 (123) 456-9878',
        availability: 'Available',
        experience: '6 Years',
        currentTeam: 'CollabSpace – Web Platform',
        about: 'Experienced UI/UX Designer with over 5 years of experience in creating user-centered digital experiences. Passionate about design systems, accessibility, and leading creative teams to deliver exceptional products.'
      }
    }
  })

  const renderFileCard = (file) => (
    <div className="profile-file-card" key={file.id}>
      <FaFilePdf className="profile-pdf-icon" />

      <div className="profile-file-info">
        <h4>{file.name}</h4>
        <p>By {file.owner}</p>
        <span>{file.size} • {file.time}</span>
      </div>

      <button
        title="Download"
        onClick={() => alert('This is a demo file.')}
      >
        <FaDownload />
      </button>
    </div>
  )

  return (
    <div className="profile-page">
      <Navbar />

      <main className="profile-content">

        {/* Profile header */}
        <section className="profile-header">

          <div className="profile-user">
            <div className="profile-photo">
              <span>MS</span>
            </div>

            <div className="profile-user-info">
              <h1>{profile.fullName}</h1>

              <div className="profile-user-meta">
                <span>{profile.jobTitle}</span>
                <span><FaCalendarAlt /> Join Apr 2022</span>
              </div>
            </div>

            <button
              className="profile-settings-icon"
              title="Profile Settings"
              onClick={() => navigate('/profile/settings')}
            >
              <FaCog />
            </button>
          </div>

          <div className="profile-stat-cards">
            <div className="profile-stat-card">
              <div>
                <span>Completed Tasks</span>
                <strong>140</strong>
              </div>
              <div className="profile-stat-icon tasks-icon">
                <FaClipboardList />
              </div>
            </div>

            <div className="profile-stat-card">
              <div>
                <span>Hours Worked</span>
                <strong>345</strong>
              </div>
              <div className="profile-stat-icon hours-icon">
                <FaClock />
              </div>
            </div>
          </div>

        </section>

        {/* Tabs */}
        <div className="profile-tabs">
          {['Overview', 'Tasks', 'Files'].map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? 'active' : ''}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === 'Overview' && (
          <section className="profile-overview">

            <div className="profile-about">
              <h2>About</h2>
              <p>{profile.about}</p>
            </div>

            <div className="profile-activities">
              <h2>Recent Activates</h2>

              {activities.map((activity, index) => (
                <div className="profile-activity" key={index}>
                  <span className="activity-file">♧</span>
                  <p>{activity}</p>
                  <small>{['1h ago', '4h ago', '1d ago', '2d ago'][index]}</small>
                </div>
              ))}
            </div>

          </section>
        )}

        {/* Tasks */}
        {activeTab === 'Tasks' && (
          <section className="profile-tasks">

            <div className="profile-task-column todo-column">
              <div className="profile-task-heading">
                <h2>To do</h2>
                <span>4</span>
              </div>

              <div className="profile-task-body">
                <div className="profile-task-labels">
                  <span>Name</span>
                  <span>Tasks</span>
                </div>

                {profileTasks
                  .filter((task) => task.status === 'todo')
                  .map((task) => (
                    <div className="profile-task-row" key={task.id}>
                      <span>{task.name}</span>
                      <div className="profile-task-track">
                        <div style={{ width: `${task.progress}%` }} />
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div className="profile-task-column done-column">
              <div className="profile-task-heading">
                <h2>Done</h2>
                <span>5</span>
              </div>

              <div className="profile-task-body">
                <div className="profile-task-labels">
                  <span>Name</span>
                  <span>Tasks</span>
                </div>

                {profileTasks
                  .filter((task) => task.status === 'done')
                  .map((task) => (
                    <div className="profile-task-row done-task" key={task.id}>
                      <span>{task.name}</span>
                      <FaCheckCircle />
                      <div className="profile-task-track">
                        <div style={{ width: `${task.progress}%` }} />
                      </div>
                    </div>
                  ))}
              </div>
            </div>

          </section>
        )}

        {/* Files */}
        {activeTab === 'Files' && (
          <section className="profile-files">
            {profileFiles.map(renderFileCard)}
          </section>
        )}

      </main>
    </div>
  )
}

export default Profile
