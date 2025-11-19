import React from 'react'
import Header from '../other/header.jsx'
import TaskListNumbers from '../other/TaskListNumbers.jsx'
import TaskList from '../TaskList/TaskList.jsx'

const EmployeeDashboard = () => {
  return (
    <div>
        <div className='p-10 bg-[#1C1C1C] h-screen'>
            <Header/>
            <TaskListNumbers/>
            <TaskList/>
        </div>
    </div>
  )
}

export default EmployeeDashboard