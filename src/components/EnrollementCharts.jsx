import { ResponsiveContainer,LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Line } from "recharts"
import { enrollmentData } from "../data/dashboardData"
const EnrollementCharts = () => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <h1 className="text-lg font-semibold mb-5">Student Enrollement</h1>
      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={enrollmentData}>
                <CartesianGrid strokeDasharray="3 3"/>
                <XAxis dataKey="month"/>
                <YAxis  />
                <Tooltip 
                 />

                <Line 
                type="monotone"
                dataKey="students"
                stroke="#8B5CF6"
                strokeWidth={3}
                
                />
            </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default EnrollementCharts
