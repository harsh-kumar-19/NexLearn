import { useEffect, useState } from "react"
import {stats} from "../data/dashboardData.js"
import { Search, BellDot, SearchCheck} from "lucide-react"
import EnrollementCharts from "../components/EnrollementCharts.jsx"
import RevenueChart from "../components/RevenueChart.jsx"
import RecentActivities from "../components/RecentActivities.jsx"
import TopCourses from "../components/TopCourses.jsx"



const Dashboard = () => {
    const admin = {
        name : "harsh"
    }
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    },[]);

  return (
    <div>
        <div className="flex items-center justify-end gap-4 w-full">
            <div className="relative">
                <Search
                 size={18}
                 className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input type="text" placeholder="Search.."
                className="w-52 bg-gray-100 text-gray-800 outline-0 rounded-xl pl-10 py-2 text-sm focus:ring-purple-400" />
            </div>
            <SearchCheck className="text-gray-600 cursor-pointer" size={20} />
            <BellDot className="text-gray-600 cursor-pointer" size={20} />
            <div className="flex items-center gap-2 cursor-pointer">
                <img
                src="https://i.pravatar.cc/100"
                alt="Admin"
                className="w-9 h-9 rounded-full object-cover"
                 />
                <p className="text-sm font-medium text-gray-800">Admin</p>
            </div>
        </div>
      <div className="flex justify-between items-center mb-8">
        <div>
            <h1 className="text-2xl font-bold text-gray-800">
                Good Morning, {admin.name}!</h1>
            <p className="text-sm text-gray-500 mt-1">
                Here is what's happening on your platform today</p>
        </div>
        <div className="bg-slate-300 p-2 rounded-2xl mt-3 text-right">
            <p className="text-sm font-semibold text-gray-700">{currentTime.toLocaleDateString("en-IN", {
                day : "numeric",
                month : "short",
                year : "numeric"
            })}</p>
            <p className="text-xs text-gray-500 mt-1">{currentTime.toLocaleTimeString("en-IN", {
                hour : "2-digit",
                minute : "2-digit",
                second : "2-digit"
            })}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {
        stats.map((stat) => {
            const Icon = stat.icon;
            return (
                <div 
                className="bg-white p-5 rounded-xl shadow-sm 
                border border-gray-100 flex items-center gap-4"
                 key={stat.title}>
                    <div className="bg-purple-100 text-purple-600 p-3 rounded-xl">
                        <Icon size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
                        <p className="text-xs text-green-600 mt-1">{stat.growth} from last month</p>
                    </div>
                </div>
            )
        })
      }
      </div>
      <div className="mt-8 grid grid-cols-1 xl:grid-cols-2 gap-5">
        <EnrollementCharts />
        <RevenueChart />
      </div>
      <div className="mt-8 grid grid-cols-1 xl:grid-cols-2 gap-5 mb-5">
        <RecentActivities />
        <TopCourses />
      </div>
    </div>
  )
}

export default Dashboard
