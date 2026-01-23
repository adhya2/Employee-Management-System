import React from 'react'
import Header from '../other/header.jsx'
import CreateTask from '../other/createTask.jsx'
import AllTask from '../other/AllTask.jsx'

const AdminDashboard = () => {
  return (
    <div className='h-screen w-full p-7'>
        <Header/>
        <CreateTask/>
        <AllTask/>
    </div>
  )
}

export default AdminDashboard