import React from 'react'
import Header from '../other/header.jsx'
import CreateTask from '../other/createTask.jsx'

const AdminDashboard = () => {
  return (
    <div className='h-screen w-full p-7'>
        <Header/>
        <CreateTask/>
    </div>
  )
}

export default AdminDashboard