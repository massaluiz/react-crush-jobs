import {Outlet} from 'react-router-dom'
import Navbar from '../components/navBars/Navbar.jsx'

export const MainLayout = () => {
  return (
    <>
        <Navbar />
        <Outlet />
    </>
  )
}