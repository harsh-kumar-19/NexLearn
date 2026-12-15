import { Route, Routes } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import Students from "./pages/Students"
import Layout from "./components/Layout"
import StudentProfile from "./pages/StudentProfile"
import Courses from "./pages/Courses"
import Chat from "./pages/Chat"
import Wishlist from "./Wishlist"
import Transactions from "./pages/Transactions"
import { Certificate } from "lucide-react"

const App = () => {
  
  return (
    <div>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="students" element={<Students />} />
          <Route path="students/:id" element={<StudentProfile />} />
          <Route path="course" element={<Courses />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="chat" element={<Chat />} />
          <Route path="transaction" element={<Transactions />} />
          <Route path="certificate" element={<Certificate />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
