
import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Navbar from '../utilite/navbar'
import Typography from '@mui/material/Typography'
import ProjectTasks from './ProjectTasks';
import ProjectTeams from './ProjectTeams';
import ProjectFiles from './ProjectFiles'
const Alpha = () => {

  const { id } = useParams()
  const [activeTab, setActiveTab] = useState('Overview')

  const members = [
    { name: 'Mohanad Wahib', role: 'Leader', avatar: 'M' },
    { name: 'Sara Hassan', role: 'Designer', avatar: 'S' },
    { name: 'Ali Mohamed', role: 'Developer', avatar: 'A' },
    { name: 'Khalid Mousa', role: 'Developer', avatar: 'K' }
  ]

  const tabs = ['Overview', 'Tasks', 'Teams', 'Files']

  return (
    <div className="alpha-page">

      <Navbar />

      <div className="alpha-content">

        {/* Breadcrumb */}

        <div className="breadcrumb">
          <Link to="/dashboard">Projects</Link>
          <i className="fa-solid fa-chevron-right"></i>
          <span>Alpha</span>
        </div>

        {/* Project Header */}

        <div className="alpha-header">

          <div>
            <div className="alpha-title">
              <Typography variant="h5">Alpha</Typography>
              <span className="complete-badge">42% Complete</span>
            </div>
          </div>

          <div className="due-card">
            <Typography>Due Date</Typography>
            <div className="due-progress">
              <div></div>
            </div>
            <div className="due-info">
              <span>Start Date: Oct 12</span>
              <span>Deadline: Dec 25</span>
            </div>
          </div>

        </div>

        {/* Tabs */}

        <div className="alpha-tabs">
          {tabs.map(tab => (
            <button
              key={tab}
              className={activeTab === tab ? 'active-tab' : ''}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview Content */}

        {activeTab === 'Overview' && (

          <div className="alpha-grid">

            <div className="alpha-left">

              {/* Description */}

              <div className="alpha-card description-card">
                <Typography variant="h6">Description</Typography>

                <p>
                  This project focuses on organizing tasks, tracking
                  progress, and coordinating team efforts to ensure
                  timely delivery and clear visibility across all
                  project activities.
                </p>
              </div>

              {/* Project Overview */}

              <div className="alpha-card overview-card">

                <div className="card-heading">
                  <Typography variant="h6">Project overview</Typography>

                  <div className="chart-filters">
                    <select>
                      <option>All Projects</option>
                      <option>Alpha</option>
                    </select>

                    <select>
                      <option>This Year</option>
                      <option>This Month</option>
                    </select>
                  </div>
                </div>

                <div className="chart-area">

                  <div className="chart-labels">
                    <span>25k</span>
                    <span>20k</span>
                    <span>15k</span>
                    <span>10k</span>
                    <span>5k</span>
                    <span>0k</span>
                  </div>

                  <svg
                    viewBox="0 0 600 180"
                    preserveAspectRatio="none"
                    className="project-chart"
                  >
                    <defs>
                      <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#397cff" stopOpacity=".2" />
                        <stop offset="100%" stopColor="#397cff" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    <path
                      d="M0 120 C50 100 80 85 120 110 S190 155 230 75 S280 65 320 85 S350 155 390 95 S450 115 490 105 S560 95 600 35 L600 180 L0 180 Z"
                      fill="url(#chartFill)"
                    />

                    <path
                      d="M0 120 C50 100 80 85 120 110 S190 155 230 75 S280 65 320 85 S350 155 390 95 S450 115 490 105 S560 95 600 35"
                      fill="none"
                      stroke="#397cff"
                      strokeWidth="2"
                    />
                  </svg>

                  <div className="chart-months">
                    <span>Jan</span>
                    <span>Feb</span>
                    <span>Mar</span>
                    <span>Apr</span>
                    <span>May</span>
                    <span>Jun</span>
                  </div>

                </div>
              </div>

              {/* Product Details */}

              <div className="alpha-card product-details">

                <Typography variant="h6">Product Details</Typography>

                <div className="details-grid">

                  <div className="detail-item">
                    <div className="detail-icon blue-icon">
                      <i className="fa-solid fa-briefcase"></i>
                    </div>
                    <div>
                      <small>Project Type</small>
                      <strong>SaaS</strong>
                    </div>
                  </div>

                  <div className="detail-item">
                    <div className="detail-icon pink-icon">
                      <i className="fa-regular fa-calendar"></i>
                    </div>
                    <div>
                      <small>Start Date</small>
                      <strong>Oct 12</strong>
                    </div>
                  </div>

                  <div className="detail-item">
                    <div className="detail-icon orange-icon">
                      <i className="fa-regular fa-calendar-check"></i>
                    </div>
                    <div>
                      <small>Deadline</small>
                      <strong>Dec 25</strong>
                    </div>
                  </div>

                  <div className="detail-item">
                    <div className="detail-icon red-icon">
                      <i className="fa-solid fa-circle-exclamation"></i>
                    </div>
                    <div>
                      <small>Priority</small>
                      <strong>High</strong>
                    </div>
                  </div>

                  <div className="detail-item">
                    <div className="detail-icon purple-icon">
                      <i className="fa-solid fa-check-double"></i>
                    </div>
                    <div>
                      <small>Total Tasks</small>
                      <strong>140</strong>
                    </div>
                  </div>

                </div>

              </div>

            </div>

            {/* Right Side */}

            <div className="alpha-right">

              {/* Progress */}

              <div className="alpha-card progress-card">

                <Typography variant="h6">Project Progress</Typography>

                <div className="gauge">
                  <svg viewBox="0 0 200 120">
                    <path
                      d="M 25 100 A 75 75 0 0 1 175 100"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="9"
                      strokeLinecap="round"
                    />

                    <path
                      d="M 25 100 A 75 75 0 0 1 175 100"
                      fill="none"
                      stroke="#25252b"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray="198 236"
                    />

                    <line
                      x1="100"
                      y1="100"
                      x2="119"
                      y2="55"
                      stroke="#25252b"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />

                    <circle cx="100" cy="100" r="6" fill="#25252b" />
                  </svg>

                  <strong>78%</strong>
                  <small>Project Completed</small>
                </div>

                <div className="progress-stats">
                  <div>
                    <strong>16</strong>
                    <small>Pending tasks</small>
                  </div>

                  <div>
                    <strong>36/94</strong>
                    <small>In progress tasks</small>
                  </div>

                  <div>
                    <strong>42/94</strong>
                    <small>Completed tasks</small>
                  </div>
                </div>

              </div>

              {/* Team Members */}

              <div className="alpha-card members-card">

                <div className="members-heading">
                  <Typography variant="h6">Team Members</Typography>
                  <span>UI/UX⌄</span>
                </div>

                <div className="members-list">

                  {members.map((member, index) => (
                    <div className="member" key={index}>

                      <div className="member-avatar">
                        {member.avatar}
                      </div>

                      <div>
                        <strong>{member.name}</strong>
                        {index === 0 && <small>{member.role}</small>}
                      </div>

                    </div>
                  ))}

                </div>

              </div>

            </div>

          </div>

        )}

      {activeTab === 'Tasks' && <ProjectTasks />}

{activeTab === 'Teams' && <ProjectTeams/>}

{activeTab === 'Files' &&<ProjectFiles/>}

      </div>

    </div>
  )
}

export default Alpha
