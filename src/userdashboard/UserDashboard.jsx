import React from 'react'
import DashboardHeader from '../components/DashboardHeader'
import UserSidebar from './UserSidebar'

function UserDashboard() {
  return (
    <div className='flex '>
        <UserSidebar/>
        <div className='h-screen w-full bg-red-300'>
        <DashboardHeader/>
            <h1>Hello</h1>
        </div>
    </div>
  )
}

export default UserDashboard