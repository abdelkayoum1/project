
import React from 'react'
import './ProjectTeams.css'

const teamsData = [
  {
    id: 1,
    name: 'UI/UX',
    color: 'uiux',
    completion: 42,
    members: [
      { id: 1, name: 'Mohanad Wahib', role: 'Leader', completed: 12, total: 20 },
      { id: 2, name: 'Sara Hassan', role: 'UI Designer', completed: 9, total: 20 },
      { id: 3, name: 'Ali Mohamed', role: 'UX Designer', completed: 14, total: 20 },
      { id: 4, name: 'Khalid Mousa', role: 'UX Researcher', completed: 18, total: 20 },
      { id: 5, name: 'Ahmed Ali', role: 'Product Designer', completed: 4, total: 20 },
      { id: 6, name: 'Nour Hassan', role: 'Visual Designer', completed: 9, total: 20 }
    ]
  },
  {
    id: 2,
    name: 'Frontend',
    color: 'frontend',
    completion: 42,
    members: [
      { id: 1, name: 'Mohanad Wahib', role: 'Front Leader', completed: 12, total: 20 },
      { id: 2, name: 'Sara Hassan', role: 'React Dev', completed: 9, total: 20 },
      { id: 3, name: 'Ali Mohamed', role: 'Frontend Dev', completed: 14, total: 20 },
      { id: 4, name: 'Khalid Mousa', role: 'UI Engineer', completed: 18, total: 20 },
      { id: 5, name: 'Ahmed Ali', role: 'Frontend Dev', completed: 4, total: 20 }
    ]
  },
  {
    id: 3,
    name: 'Backend',
    color: 'backend',
    completion: 42,
    members: [
      { id: 1, name: 'Mohanad Wahib', role: 'Back Leader', completed: 12, total: 20 },
      { id: 2, name: 'Sara Hassan', role: 'Backend Dev', completed: 9, total: 20 },
      { id: 3, name: 'Ali Mohamed', role: 'API Engineer', completed: 14, total: 20 },
      { id: 4, name: 'Khalid Mousa', role: 'Backend Dev', completed: 18, total: 20 },
      { id: 5, name: 'Ahmed Ali', role: 'Database Engineer', completed: 4, total: 20 },
      { id: 6, name: 'Nour Hassan', role: 'Junior Backend', completed: 9, total: 20 }
    ]
  },
  {
    id: 4,
    name: 'Marketing',
    color: 'marketing',
    completion: 42,
    members: [
      { id: 1, name: 'Mohanad Wahib', role: 'Marketing Lead', completed: 12, total: 20 },
      { id: 2, name: 'Sara Hassan', role: 'Content Strategist', completed: 9, total: 20 },
      { id: 3, name: 'Ali Mohamed', role: 'Growth Specialist', completed: 14, total: 20 },
      { id: 4, name: 'Khalid Mousa', role: 'SEO Specialist', completed: 18, total: 20 }
    ]
  }
]

const ProjectTeams = () => {
  return (
    <div className="teams-board">

      {teamsData.map(team => (

        <div className="team-column" key={team.id}>

          <div className={`team-header ${team.color}`}>
            <h3>{team.name}</h3>
            <span>{team.completion}% Completed</span>
          </div>

          <div className="team-body">

            <div className="team-table-header">
              <span>Name</span>
              <span>Tasks</span>
            </div>

            {team.members.map(member => {

              const percentage = member.total > 0
                ? (member.completed / member.total) * 100
                : 0

              return (
                <div className="team-member-row" key={member.id}>

                  <div className="team-member-avatar">
                    {member.name.charAt(0)}
                  </div>

                  <div className="team-member-info">

                    <div className="team-member-details">
                      <span className="team-member-name">
                        {member.name}
                      </span>
                      <span className="team-member-role">
                        {member.role}
                      </span>
                    </div>

                    <div className="team-progress-row">

                      <div className="team-progress-track">
                        <div
                          className="team-progress-fill"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>

                      <span className="team-task-count">
                        {member.completed}/{member.total}
                      </span>

                    </div>

                  </div>

                </div>
              )
            })}

          </div>

        </div>

      ))}

    </div>
  )
}

export default ProjectTeams
