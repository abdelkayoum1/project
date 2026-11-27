
import React from 'react'
import Navbar from '../utilite/navbar'
import {
  FaClipboardList,
  FaCheckCircle,
  FaChartLine,
  FaCalendarAlt,
  FaArrowRight,
  FaRobot,
  FaPaperPlane,
  FaFilePdf,
  FaDownload,
  FaChevronDown,
  FaPlus
} from 'react-icons/fa'
import "./dashboard.css";

const stats = [
  { title: 'Pending Tasks', value: 32, note: '+9% from last month', icon: <FaClipboardList />, color: 'orange', progress: 32 },
  { title: 'In Progress', value: 40, note: '+12% from last month', icon: <FaClipboardList />, color: 'blue', progress: 43 },
  { title: 'Completed', value: 22, note: '+16% from last month', icon: <FaCheckCircle />, color: 'green', progress: 22 },
  { title: 'Completion Rate', value: '33%', note: '+22% from last month', icon: <FaChartLine />, color: 'purple', progress: 33 }
]

const projects = [
  { name: 'Alpha', tasks: '100 / 140', progress: 78, color: 'purple' },
  { name: 'SepetGo', tasks: '52 / 120', progress: 43, color: 'teal' }
]

const recentFiles = [
  { name: 'UX_Research_Summary.pdf', owner: 'Mohamed Wahib', time: '13:00' },
  { name: 'Dashboard_Layout_React.jsx', owner: 'Wahib salem', time: '14:06' },
  { name: 'Database_Schema_v2.sql', owner: 'Mohamed Nadir', time: '13:00' }
]

const tasks = [
  { name: 'Creat Wireframes', date: 'due today', priority: 'High', progress: 82 },
  { name: 'User Research', date: 'due Dec 18', priority: 'Medium', progress: 52 },
  { name: 'Design System Updates', date: 'due Dec 20', priority: 'Low', progress: 42 }
]

const team = [
  { name: 'Mohanad Wahib', role: 'Leader', progress: 85, count: '12/14' },
  { name: 'Sara Hassan', role: 'Designer', progress: 65, count: '10/16' },
  { name: 'Ali Mohamed', role: 'Developer', progress: 32, count: '4/12' },
  { name: 'Khalid Mousa', role: 'Developer', progress: 78, count: '11/16' },
  { name: 'Mahmoud Salah', role: 'Designer', progress: 70, count: '12/14' },
  { name: 'Ahmed Mohamed', role: 'Developer', progress: 55, count: '6/12' }
]

const meetings = [
  { name: 'Design Review', date: 'Today', time: '14:00 - 15:00', people: '+3' },
  { name: 'Sprint Planning Meeting', date: 'Dec 12', time: '13:00 - 13:30', people: '+4' },
  { name: 'UX Feedback Session', date: 'Dec 18', time: '14:00 - 15:00', people: '+5' }
]

const Dashboard = () => {
  return (
    <div className="dashboard-page">
      <Navbar />

      <main className="dashboard-content">

        {/* Statistics */}
        <section className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.title}>
              <div className="stat-top">
                <span>{stat.title}</span>
                <div className={`stat-icon ${stat.color}`}>
                  {stat.icon}
                </div>
              </div>

              <div className="stat-value">{stat.value}</div>
              <p className="stat-note">↗ {stat.note}</p>

              {stat.title !== 'Completion Rate' && (
                <div className="stat-progress">
                  <div
                    className={`stat-progress-fill ${stat.color}`}
                    style={{ width: `${stat.progress}%` }}
                  />
                </div>
              )}

              {stat.title === 'Completion Rate' && (
                <div className="completion-circle">
                  <div className="circle-inner">33%</div>
                </div>
              )}
            </div>
          ))}
        </section>

        {/* Middle section */}
        <section className="dashboard-middle">

          <div className="dashboard-panel overview-panel">
            <div className="panel-heading">
              <h3>Project overview</h3>
              <div className="panel-filters">
                <span>All Projects <FaChevronDown /></span>
                <span>This Year <FaChevronDown /></span>
              </div>
            </div>

            <div className="chart-area">
              <div className="chart-values">
                <span>25k</span>
                <span>20k</span>
                <span>15k</span>
                <span>10k</span>
                <span>5k</span>
                <span>0k</span>
              </div>

              <svg viewBox="0 0 600 180" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity=".15" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <path
                  d="M0 120 C50 95 85 65 130 105 S205 150 245 50 S310 95 350 105 S385 160 420 95 S480 105 520 100 S570 80 600 20 L600 180 L0 180 Z"
                  fill="url(#chartFill)"
                />

                <path
                  d="M0 120 C50 95 85 65 130 105 S205 150 245 50 S310 95 350 105 S385 160 420 95 S480 105 520 100 S570 80 600 20"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2"
                />
              </svg>

              <div className="chart-months">
                <span>Jan</span><span>Feb</span><span>Mar</span>
                <span>Apr</span><span>May</span><span>Jun</span>
              </div>
            </div>
          </div>

          <div className="dashboard-panel">
            <div className="panel-heading">
              <h3>Active Projects</h3>
              <a href="/projects">View All</a>
            </div>

            <div className="active-projects">
              {projects.map((project) => (
                <div className="active-project" key={project.name}>
                  <div className="project-name">
                    <span className={`project-dot ${project.color}`} />
                    {project.name}
                  </div>
                  <div className="project-progress">
                    <div className={`project-progress-fill ${project.color}`}
                      style={{ width: `${project.progress}%` }} />
                  </div>
                  <small>Task: {project.tasks}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-panel">
            <div className="panel-heading">
              <h3>Recent Files</h3>
              <a href="/projects">View All</a>
            </div>

            <div className="recent-files">
              {recentFiles.map((file) => (
                <div className="recent-file" key={file.name}>
                  <FaFilePdf className="recent-pdf-icon" />
                  <div className="recent-file-info">
                    <strong>{file.name}</strong>
                    <small>By {file.owner} • {file.time}</small>
                  </div>
                  <FaDownload className="recent-download" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom section */}
        <section className="dashboard-bottom">

          <div className="dashboard-panel">
            <div className="panel-heading">
              <h3>Tasks</h3>
              <a href="/tasks">View All</a>
            </div>

            <div className="task-list">
              {tasks.map((task) => (
                <div className="task-item" key={task.name}>
                  <div className="task-item-top">
                    <span>{task.name}</span>
                    <span className={`priority ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </div>
                  <div className="task-date">{task.date}</div>
                  <div className="task-progress">
                    <div style={{ width: `${task.progress}%` }} />
                  </div>
                  <small>{task.progress}%</small>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-panel">
            <div className="panel-heading">
              <h3>Teams</h3>
              <span className="team-filter">UI/UX <FaChevronDown /></span>
            </div>

            <div className="team-list">
              <div className="team-list-heading">
                <span>Name</span><span>Tasks</span>
              </div>

              {team.map((member) => (
                <div className="team-item" key={member.name}>
                  <div className="team-member-name">
                    <span className="member-avatar">
                      {member.name.charAt(0)}
                    </span>
                    <span>{member.name}</span>
                    <small>{member.role}</small>
                  </div>

                  <div className="team-progress">
                    <div><span style={{ width: `${member.progress}%` }} /></div>
                    <small>{member.count}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-panel">
            <div className="panel-heading">
              <h3>Up coming meetings</h3>
              <a href="/meetings">View All</a>
            </div>

            <div className="meeting-list">
              {meetings.map((meeting) => (
                <div className="meeting-item" key={meeting.name}>
                  <div className="meeting-top">
                    <strong>{meeting.name}</strong>
                    <small>{meeting.date} <FaCalendarAlt /></small>
                  </div>
                  <div className="meeting-bottom">
                    <div className="meeting-avatars">
                      <span>A</span><span>S</span><span>M</span>
                      <small>{meeting.people}</small>
                    </div>
                    <small>{meeting.time}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-panel ask-ai-panel">
            <div className="panel-heading">
              <h3>Ask AI</h3>
            </div>

            <div className="ai-content">
              <FaRobot />
              <p>ask me anything about...</p>
            </div>

            <div className="ai-input">
              <input placeholder="ask me anything about..." />
              <button><FaPaperPlane /></button>
            </div>
          </div>

        </section>
      </main>
    </div>
  )
}

export default Dashboard
