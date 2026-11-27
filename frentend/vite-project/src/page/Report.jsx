
import React, { useState } from 'react'
import Navbar from '../utilite/navbar'
import {
  FaChevronDown,
  FaCalendarAlt
} from 'react-icons/fa'
import './Reports.css'

const reportStats = [
  {
    title: 'Task Completion Rate',
    value: '70 %',
    change: '+3%',
    status: 'positive',
    note: 'From last month'
  },
  {
    title: 'Projects Completion Rate',
    value: '88 %',
    change: '+6%',
    status: 'positive',
    note: 'From last month'
  },
  {
    title: 'Teams Activity Rate',
    value: '67 %',
    change: '-4%',
    status: 'negative',
    note: 'From last month'
  }
]

const barValues = [90, 58, 40, 74, 73, 86, 86, 86, 86, 86]
const barLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jun', 'Jun', 'Jun', 'Jun']

const projectValues = [35, 45, 45, 55, 55, 58, 58, 75, 85, 85, 90, 90, 90, 95, 90, 95, 90]

const workerValues = [10, 16, 23, 29, 38, 55, 53, 57, 92, 105]
const workerLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', '2016', '2017', '2018', '2019']

const Reports = () => {
  const [reportType, setReportType] = useState('')
  const [note, setNote] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [projectFilter, setProjectFilter] = useState('All Projects')
  const [activityFilter, setActivityFilter] = useState('Monthly')
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!reportType || !startDate || !endDate) {
      setMessage('Please select report type and dates.')
      return
    }

    if (startDate > endDate) {
      setMessage('End date must be after start date.')
      return
    }

    const report = {
      type: reportType,
      note,
      startDate,
      endDate
    }

    console.log('Submitted report:', report)
    setMessage('Report submitted successfully!')

    setReportType('')
    setNote('')
    setStartDate('')
    setEndDate('')
  }

  return (
    <div className="reports-page">
      <Navbar />

      <main className="reports-content">

        {/* Statistics cards */}
        <section className="report-stats">
          {reportStats.map((stat) => (
            <div className="report-stat-card" key={stat.title}>
              <h3>{stat.title}</h3>

              <strong>{stat.value}</strong>

              <p className={stat.status}>
                {stat.change} <span>{stat.note}</span>
              </p>
            </div>
          ))}
        </section>

        {/* Charts section */}
        <section className="reports-charts">

          {/* Bar chart */}
          <div className="report-panel">
            <h2>Task Completion Time vs Deadline</h2>

            <div className="bar-chart">
              <div className="chart-y-axis">
                {[100, 75, 50, 25, 0].map((value) => (
                  <span key={value}>{value}</span>
                ))}
              </div>

              <div className="bar-chart-content">
                <div className="bar-chart-grid">
                  {[100, 75, 50, 25, 0].map((value) => (
                    <span key={value} />
                  ))}
                </div>

                <div className="bars">
                  {barValues.map((value, index) => (
                    <div className="bar-item" key={index}>
                      <div
                        className="bar"
                        style={{ height: `${value}%` }}
                        title={`${value}%`}
                      />
                      <small>{barLabels[index]}</small>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Projects progress */}
          <div className="report-panel">
            <div className="report-panel-heading">
              <h2>Projects Progress</h2>

              <select
                value={projectFilter}
                onChange={(event) => setProjectFilter(event.target.value)}
              >
                <option>All Projects</option>
                <option>Alpha</option>
                <option>SepetGo</option>
              </select>
            </div>

            <div className="area-chart">
              <div className="area-y-axis">
                {[100, 90, 80, 70, 60, 50, 40, 30, 20, 10].map((value) => (
                  <span key={value}>{value}</span>
                ))}
              </div>

              <svg viewBox="0 0 500 180" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="projectGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#86efac" stopOpacity=".65" />
                    <stop offset="100%" stopColor="#86efac" stopOpacity=".05" />
                  </linearGradient>
                </defs>

                <path
                  d="M0 135 L35 115 L65 115 L95 98 L125 98 L155 92 L185 92 L215 65 L245 55 L275 20 L305 20 L335 10 L365 10 L395 10 L425 0 L455 10 L480 0 L500 10 L500 180 L0 180 Z"
                  fill="url(#projectGradient)"
                />

                <path
                  d="M0 135 L35 115 L65 115 L95 98 L125 98 L155 92 L185 92 L215 65 L245 55 L275 20 L305 20 L335 10 L365 10 L395 10 L425 0 L455 10 L480 0 L500 10"
                  fill="none"
                  stroke="#86efac"
                  strokeWidth="3"
                />
              </svg>
            </div>

            <div className="area-chart-labels">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', '2016', '2017', '2018', '2019'].map((label, index) => (
                <span key={index}>{label}</span>
              ))}
            </div>
          </div>

          {/* Worker activity */}
          <div className="report-panel">
            <div className="report-panel-heading">
              <h2>Worker Activity Rate</h2>

              <select
                value={activityFilter}
                onChange={(event) => setActivityFilter(event.target.value)}
              >
                <option>Monthly</option>
                <option>Weekly</option>
                <option>Yearly</option>
              </select>
            </div>

            <div className="worker-chart">
              <div className="worker-y-axis">
                {[100, 90, 80, 70, 60, 50, 40, 30, 20, 10].map((value) => (
                  <span key={value}>{value}</span>
                ))}
              </div>

              <svg viewBox="0 0 500 180" preserveAspectRatio="none">
                <polyline
                  points={workerValues.map((value, index) => {
                    const x = (index / (workerValues.length - 1)) * 480
                    const y = 170 - (value / 110) * 160
                    return `${x},${y}`
                  }).join(' ')}
                  fill="none"
                  stroke="#0866ff"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="worker-chart-labels">
              {workerLabels.map((label, index) => (
                <span key={index}>{label}</span>
              ))}
            </div>
          </div>

          {/* Submit report */}
          <div className="report-panel submit-report-panel">
            <div className="report-panel-heading">
              <h2>Submit a detailed report</h2>
              <span className="report-ai">Ai</span>
            </div>

            <form onSubmit={handleSubmit} className="report-form">

              <select
                value={reportType}
                onChange={(event) => setReportType(event.target.value)}
                required
              >
                <option value="">Select Report Type</option>
                <option value="Task Report">Task Report</option>
                <option value="Project Report">Project Report</option>
                <option value="Team Report">Team Report</option>
                <option value="Performance Report">Performance Report</option>
              </select>

              <input
                type="text"
                placeholder="Add Note"
                value={note}
                onChange={(event) => setNote(event.target.value)}
              />

              <div className="report-date-fields">
                <label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(event) => setStartDate(event.target.value)}
                    required
                  />
                </label>

                <label>
                  <input
                    type="date"
                    value={endDate}
                    min={startDate || undefined}
                    onChange={(event) => setEndDate(event.target.value)}
                    required
                  />
                </label>
              </div>

              {message && (
                <p className="report-message">{message}</p>
              )}

              <button type="submit" className="report-submit-btn">
                Submit
              </button>

            </form>
          </div>

        </section>
      </main>
    </div>
  )
}

export default Reports
