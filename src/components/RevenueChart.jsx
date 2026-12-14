import { CartesianGrid, ResponsiveContainer,BarChart,XAxis, YAxis, Tooltip, Bar } from "recharts"
import { revenueData } from "../data/dashboardData"
const RevenueChart = () => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <h2 className="text-lg font-semibold mb-5">
        Revenue Overview
      </h2>
      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} horizontal={false}/>
                <XAxis dataKey="month" />
            <YAxis />

            <Tooltip />

            <Bar
              dataKey="revenue"
              fill="#8B5CF6"
              barSize={35}
              radius={[6, 6, 0, 0]}
            />
            </BarChart>

        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default RevenueChart
