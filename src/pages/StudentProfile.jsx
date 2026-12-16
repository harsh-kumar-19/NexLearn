import { Link, useParams } from "react-router-dom"
import { students } from "../data/studentsData"
import { enrollments } from "../data/enrollments"
import { courses } from "../data/coursesData"
import { Target, Award, Download } from "lucide-react"
import { certificates } from "../data/certificatesData"
const StudentProfile = () => {
  const { id } = useParams()
  const student = students.find(
    (item) => item.id === Number(id)
  )

  const personalInfo = [
    { label: "Name", value: student.name },
    { label: "Email", value: student.email },
    { label: "Phone", value: student.phone },
    { label: "Date of Birth", value: student.dob },
    { label: "Gender", value: student.gender },
    { label: "Address", value: student.address }
  ]
  const studentCourses = enrollments.filter(
    (item) => item.studentId === student.id
  );
  const enrolledCourses = studentCourses.map((item) => {
    const course = courses.find(
      (co) => co.id === item.courseId
    );
    return {
      ...course,
      progress: item.progress,
    };
  });
  console.log(enrolledCourses);

  const studentCertificates = certificates.filter(
    (item) => item.studentId === student.id
  );

  return (
    <div>
      <button
        className="w-[20vh] border-2 shadow-black text-sm font-medium text-black bg-white/50
                   hover:bg-purple-200 py-2.5 rounded-2xl transition cursor-pointer"
      >
        <Link to={"/students"}>
          Back to Students
        </Link>
      </button>
      <div>
        {
          <div>
            <div className="bg-white p-6 mt-5 rounded-xl border border-gray-200 shadow-sm flex gap-5">
              <div className="flex items-center gap-5">
                <img src={student.avatar} alt=""
                  className="w-20 h-20 rounded-full object-cover border-4 border-purple-50" />
              </div>
              <div className="flex-1">
                <div className="flex gap-4 items-center">
                  <h3 className="text-2xl font-bold text-gray-800">{student.name}</h3>
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${student.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-600"
                    }`}>
                    {student.status}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Student ID: #{student.id}
                  <span className="mx-2">|</span>
                  Joined: {student.joinedDate}
                </p>
              </div>

            </div>

          <div className="flex w-full lg:flex-row flex-col gap-5">
             <div className="bg-white p-6 mt-5 rounded-xl border border-gray-200 shadow-sm flex-1 min-w-0">
              <h1 className="text-2xl font-semibold text-gray-800 mb-5">Personal Information</h1>
              <div className="flex flex-col gap-4">
                {
                  personalInfo.map(
                    (item) => {
                      return (
                        <div className="grid grid-cols-2 text-sm" key={item.label}>
                          <p className="text-gray-500">{item.label} :-</p>
                          <p className="text-gray-800 font-medium">{item.value}</p>
                        </div>
                      )
                    }
                  )
                }
              </div>
            </div>
            <div className="bg-white p-6 mt-5 rounded-xl border border-gray-200 shadow-sm flex-1 min-w-0">
              <h3 className="text-2xl font-semibold text-gray-800 mb-5">Enrolled Courses</h3>
              <div>
                {
                  enrolledCourses.map((course) => {
                    const Icon = course.icon
                    return (
                      <div key={course.id}>
                        <div className="flex justify-between mb-2">
                          <div className="flex gap-2 items-center">
                            <Icon size={18} className="text-blue-500" />
                          <p className="font-medium text-gray-800">
                            {course.name}
                          </p>
                          </div>

                          <p className="text-sm font-semibold text-black">
                            {course.progress}%
                          </p>
                        </div>
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-purple-600 rounded-full"
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {course.progress === 100 ? "Completed" : "In Progress"}
                        </p>
                      </div>
                    )
                  })
                }
              </div>
            </div>
          </div>

           <div className="flex w-full lg:flex-row flex-col gap-5">
            <div className="bg-white flex-1 min-w-0 p-6 mt-5 rounded-xl border border-gray-200 shadow-sm">
                <h1 className="text-2xl font-semibold text-gray-800 mb-5">Learning Activity</h1>
                <div className="flex gap-3 items-center">
                  <Target size={18} className="text-red-600" />
                  <p className="font-semibold">Last Active :</p>
                  <p className="text-sm text-slate-600">{student.lastActive}</p>
                  </div>
                  <div className="flex gap-3 items-center">
                  <Target size={18} className="text-red-600" />
                  <p className="font-semibold">Last Login :</p>
                  <p className="text-sm text-slate-800">{student.lastLogin}</p>
                </div>
           </div>
            <div className="bg-white flex-1 min-w-0 p-6 mt-5 rounded-xl border border-gray-200 shadow-sm">
                <h1 className="text-2xl font-semibold text-gray-800 mb-5">Certificate</h1>
           </div>

           </div>
          </div>

        }
      </div>
    </div>
  )
}

export default StudentProfile
