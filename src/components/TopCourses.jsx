import { BookOpen, StarCheck } from "lucide-react"
import { topCourses } from "../data/dashboardData"

const TopCourses = () => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-lg font-semibold">Top Courses</h2>
        <button className="text-sm text-purple-600 cursor-pointer">
          View All
        </button>
      </div>
      <div className="flex flex-col gap-3">
        {
            topCourses.map((course) => {
                return (
                    <div key={course.id} className="flex items-center gap-3">
                        <div className={`${course.color} p-3 rounded-xl`}>
                            <BookOpen size={22}/>
                        </div>
                        <div className="flex-1">
                            <div className="flex gap-4 items-center">
                                                            <h3 className="text-sm font-semibold text-gray-800">{course.name}</h3>
                                                            <div className="flex items-center gap-1">
                                                                <p>{course.rating}</p>
                                                            <StarCheck size={15} className="text-yellow-300" />
                                                            </div>

                            </div>
                            <p className="text-xs text-gray-400 mt-1/2">
                                {course.instructor} . {course.category}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm font-semibold text-gray-800">
                                {course.students}
                            </p>
                            <p className="text-xs text-gray-400">
                                Students
                            </p>
                            
                        </div>
                    </div>
                )
            })
        }
      </div>
    </div>
  )
}

export default TopCourses
