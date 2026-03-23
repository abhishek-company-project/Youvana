import React from 'react'
import AdminSidebar from './AdminSidebar'
import DashboardHeader from '../components/DashboardHeader'
import { Outlet } from 'react-router-dom'

function AdminDashboard() {
  return (
    <div className='flex '>
        <AdminSidebar/>
        <div className='h-screen w-full bg-red-300'>
        <DashboardHeader/>
            <Outlet/>
        </div>
    </div>
  )
}

export default AdminDashboard