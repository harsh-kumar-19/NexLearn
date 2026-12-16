import { CheckCircle, Clock, GraduationCap, Search, User, UsersRound, Download, Grid2X2, List } from "lucide-react"
import { enrollments } from "../data/enrollments";
import { students } from "../data/studentsData";
import { courses } from "../data/coursesData";
import { Link } from "react-router-dom";

const student = students.find(
  (student) => student.id === 1
);

const studentEnrollments = enrollments.filter(
  (item) => item.studentId === student.id
);

const studentCourses = studentEnrollments.map((item) => {
  const course = courses.find(
    (course) => course.id === item.courseId
  );
  return {
    ...course,
    progress: item.progress
  }
})

const activeStudents = students.filter(
  (student) => student.status === "Active"
).length;

const enrolledStudents = enrollments.filter(
  (student) => student.progress
).length;
const completedStudents = enrollments.filter(
  (student) => student.progress === 100
).length;
const pendingStudents = enrollments.filter(
  (student) => student.progress < 100
).length;

const studentStats = [
  {
    title: "Active",
    value: activeStudents,
    icon: User,
    dotColor : "bg-green-400"
  },
  {
    title: "Enrolled",
    value: enrolledStudents,
    icon: GraduationCap,
    dotColor : "bg-cyan-400"
  },
  {
    title: "Completed",
    value: completedStudents,
    icon: CheckCircle,
    dotColor : "bg-green-400"
  },
  {
    title: "Pending",
    value: pendingStudents,
    icon: Clock,
    dotColor : "bg-yellow-400"
  }
]

const admin = {
  name : "Harsh kumar",
}
const Students = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="bg-purple-700 p-3 text-white rounded-xl" >
          <Search size={22} />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-800">Dashboard</h3>
          <p className="text-sm text-gray-500 mt-1">Welcome back, {admin.name}</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-violet-500 to-purple-700 text-white p-6 rounded-2xl shadow-lg space-y-6">
        <div className="flex items-center gap-4">
          <div className="bg-white/20 p-4 rounded-xl">
        <UsersRound size={32} />
          </div>
        <div>
          <h2 className="text-2xl font-bold">{students.length} Students</h2>
          <p className="text-sm text-purple-100 mt-1">Total Registered Students</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {
          studentStats.map(
            (student) => {
              const Icon = student.icon;
              return (
                <div key={student.title} className="flex items-center gap-3 bg-white/10 border border-white/40 p-4 rounded-xl">
                  <div className="bg-white/20 p-3 rounded-full">
                    <Icon size={24} />
                  </div>
                  <div>
                  <h3 className="text-2xl font-bold">{student.value}</h3>
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${student.dotColor}`}></span>
                  <p className="text-sm text-purple-100">{student.title}</p>
                  </div>
                  </div>

                </div>
              )
            }
          )
        }
      </div>
      </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <div className="flex flex-col lg:flex-row gap-3 items-center">
        <div className="relative flex-1 w-full">
          <Search size={19} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search students by name or email..."
        className="w-full border border-gray-500 rounded-lg pl-10 pr-4 py-3 text-sm outline-none"
         />
        </div>
        
        <select 
        className="w-full lg:w-48 border border-gray-200 rounded-lg px-3 py-3 text-sm text-gray-700 outline-none cursor-pointer"
        >
          <option value="All">All Courses</option>
          {
            courses.map(
              (course) => <option key={course.id} value={course.name}>{course.name}</option>
            )
          }
        </select>
        
         <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden shrink-0">
      <button className="p-3 bg-purple-100 text-purple-700">
        <Grid2X2 size={19} />
      </button>

      <button className="p-3 text-gray-500 hover:bg-gray-100">
        <List size={19} />
      </button>
    </div>

      <button className="w-full lg:w-auto shrink-0 flex items-center justify-center cursor-pointer
       gap-2 bg-purple-600 hover:bg-purple-700 text-white px-5 py-3 rounded-lg text-sm font-medium transition">
      <Download size={18} />
      Export List
    </button>
      </div>

        </div>
      
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-5">
          {
            students.map((student) => {
              const studentEnrollments = enrollments.filter(
                (item) => item.studentId === student.id
                    ).length;
              return (
              <div key={student.id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">
                <div className="flex justify-self-start gap-5">
                  <div className="flex items-center gap-4">
                  <img
                  className="w-14 h-14 rounded-full object-cover"
                  src={student.avatar} alt={student.name} />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-gray-800">{student.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{student.email}</p>
                  <span
                    className={`inline-block mt-2 text-xs font-medium px-2.5 py-1 rounded-full ${
                    student.status === "Active"
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-yellow-600"
                  }`}
                >
                  {student.status}
                  </span>
                </div>
                </div>
                <div className="border-t border-gray-300 my-4"></div>

                <div className="flex flex-col gap-2">
                  <p className="font-semibold text-xl">Enrolled Course : {studentEnrollments}</p>
                <div className="flex justify-between items-center">
                  <p> 
                    <span className="font-medium text-gray-500 text-xs">Joined : </span>
                    <span className="text-sm font-medium text-gray-800">{student.joinedDate}</span>
                  </p>
                  <button 
                  className="w-[20vh] text-sm font-medium text-purple-800 bg-purple-50
                   hover:bg-purple-100 py-2.5 rounded-lg transition cursor-pointer"
                  >
                    <Link to={`/students/${student.id}`}>
                    View Profile 
                    </Link>
                  </button>
                  
                </div>
                </div>
                
              </div>

              )
            })
          }
      </div>
    </div>
  )
}

export default Students