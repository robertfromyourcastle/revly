import NavBar from '../components/NavBar'
import { Outlet } from 'react-router-dom'
import ReportButton from '../components/ReportButton'

function Layout() {
    return (
        <>
            <NavBar />
            <Outlet />
            <ReportButton />
        </>
    )
}

export default Layout