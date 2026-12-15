import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar"

const Layout = () => {
  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-[220px] flex-1 mt-3 mr-10">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
