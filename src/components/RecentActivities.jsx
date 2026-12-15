import { BookOpen, CheckCircle, CreditCard, UserPlus } from "lucide-react"
import { activities } from "../data/dashboardData"

const activitiesIcons = {
    enrollment : BookOpen,
    registration : UserPlus,
    completion : CheckCircle,
    payment : CreditCard
}
const RecentActivities = () => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <h2 className="text-lg font-semibold mb-5">
        Recent Activites
      </h2>
      <div className="flex gap-4 flex-col">
        {
            activities.map((activity) => {
                const Icon = activitiesIcons[activity.type];
                return (
                    <div className="flex gap-5 items-center" key={activity.id}>
                        <div className="bg-purple-100 text-purple-600 p-2 rounded-full h-fit">
                            <Icon size={18} />
                        </div>
                       <div className="flex-1">
                            <p className="text-sm text-gray-700">
                                <span className="font-semibold">
                                    {activity.name}
                                </span>{" "}
                                    {activity.action}{" "}
                                <span className="font-medium">
                                    {activity.target}
                                </span>
                            </p>

                            
                        </div>
                        <div className="">
                            <p className="text-xs text-gray-400 mt-1">
                                    {activity.time}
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

export default RecentActivities
