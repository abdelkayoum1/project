import React, { useState } from 'react'
import Navbar from '../utilite/navbar'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router-dom';
import Button from '@mui/material/Button'
const Allproject = () => {

    // const filteredProjects =
//      projectsData
//   .filter(project =>
//     project.name.toLowerCase().includes(search.toLowerCase())
//   )
//   .filter(project =>
//     filter === 'All Projects' || project.status === filter
//   )
//   .sort((a, b) =>
//     sort === 'Newest' ? b.id - a.id : a.id - b.id
//   )
     const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All Projects')
  const [sort, setSort] = useState('Newest')
  return (
    <div  className='dashboard' style={{marginTop:'60px'}}>
        {/* --------navbar */}
       <Navbar/>
<div  className='dashboard-content' style={{width:"100%",position:'absolute', top:"60px",left:0,padding:"20px"}}>
       <div className="allproject"  style={{display:'flex',width:"100%",justifyContent:'space-between',alignItems:'center'}}>
        <Typography style={{color:"black",cursor:'pointer'}}>All Projects</Typography>
        <div className="addproject"  style={{display:'flex',cursor:'pointer',alignItems:'center',background:'blue',paddingLeft:"10px",paddingRight:'10px', borderRadius:'20px',gap:'5px',cursor:'pointer'}}>
            <Button  style={{color:"white"}}>Add Project</Button>
            <i class="fa-solid fa-plus" style={{color:'white',position:'absolute',right:'24px',fontSize:'13px'}}></i>
       
       </div>
       
        </div>
       </div>
       {/* ------------allproject */}
         <div className="project-tools">

          <div className="project-search">
            <i className="fa-solid fa-magnifying-glass"></i>

            <input
              type="text"
              placeholder="Search projects..."
            //   value={search}
            //   onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="project-filters">

            <select
            //   value={filter}
            //   onChange={(e) => setFilter(e.target.value)}
            >
              <option>All Projects</option>
              <option>Active</option>
              <option>Done</option>
              <option>Pending</option>
            </select>

            <select
            //   value={sort}
            //   onChange={(e) => setSort(e.target.value)}
            >
              <option>Newest</option>
              <option>Oldest</option>
            </select>

          </div>

        </div>
        {/* ------------------------filters */}

         <div className="table-container">

          <table className="projects-table">

            <thead>
              <tr>
                <th>Project Name</th>
                <th>Start Date</th>
                <th>Deadline</th>
                <th>Status</th>
                <th>Files</th>
                <th>Teams</th>
                <th>Priority</th>
              </tr>
            </thead>
             <tbody>

              {/* {filteredProjects.length > 0 ? ( */}

                {/* filteredProjects.map((project) => ( */}

                  <tr key={""}>

                    <td>
                      <div className="project-name">
                        <span className="project-icon">
                          <i className="fa-regular fa-folder"></i>
                        </span>
                          <Link
  to={`/projects/
    ${""
        // project.id
    }
    `}
  className="project-link"
>
  {/* {project.name} */}
</Link>
                     </div>
                     </td>

                     <td>
                        {/* {project.startDate} */}

                     </td>

                  
                    <td>
                      <span className={`status
                        //  ${""
                        // project.status.toLowerCase()
                        }
                        `
                         }>
                        {/* {project.status} */}
                      </span>
                    </td>

                      <td>
                        {/* {project.deadline} */}
                        </td>
                         <td>
                      <div className="files">
                        <i className="fa-regular fa-file"></i>
                        {/* {project.files} Files */}
                      </div>
                    </td>

                     <td>
                      <div className="team-list">
                        {/* {project.teams.map((team, index) => ( */}
                          <span key={"index"} className="team-avatar">
                            {/* {team} */}
                          </span>
                        {/* ))} */}
                      </div>
                    </td>

                     <td>
                      <span className={`priority 
                        // ${""
                        // project.priority.toLowerCase()
                        }`
                        }>
                        {/* {project.priority} */}
                      </span>
                    </td>
  </tr>
     {/* )) */}
        {/* ) : ( */}

         <tr>
                  <td colSpan="7" className="empty-message">
                    No projects found
                  </td>
                </tr>
                 {/* )} */}
                    </tbody>

            </table>

            </div>
    </div>
  )
}

export default Allproject
