import { Book, LayoutGrid, UserRound, LayoutDashboard, Heart, MessageCircleText, CreditCard, Certificate, CircleQuestionMark, SquareArrowRightExit, Settings } from "lucide-react";
import { NavLink } from "react-router-dom";

const menuItems = [
  {
    name : 'Dashboard',
    path : '/dashboard',
    icon : LayoutGrid
  },
  {
    name : 'Students',
    path : '/students',
    icon : UserRound
  },
  {
    name : 'Course',
    path : '/course',
    icon : LayoutDashboard
  },
  {
    name : 'Wishlist',
    path : '/wishlist',
    icon : Heart
  },
  {
    name : 'Chat',
    path : '/chat',
    icon : MessageCircleText
  },
  {
    name : 'Transaction',
    path : '/transaction',
    icon : CreditCard 
  },
  {
    name : 'Certificate',
    path : '/certificate',
    icon : Certificate
  }
  
]

const userMenu = [
  {
    name : 'Help & Information',
    path : '/help&information',
    icon : CircleQuestionMark 
  },
  {
    name : 'Settings',
    path : '/settings',
    icon : Settings 
  },
  {
    name : 'Logout',
    path : '/logout',
    icon : SquareArrowRightExit
  }
]
const Sidebar = () => {
  return (
    <div className="w[220px] bg-slate-900 text-gray-300 h-screen p-4 fixed left-0 top-0 flex flex-col">
      <div className="flex items-center gap-3 mb-10 px-2">
        <Book size={25} className="text-purple-400" />
        <p className="text-xl font-bold text-white">NexLearn</p>
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <div>
        {
        menuItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink key={item.path} to={item.path} 
            className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200
                ${
                  isActive
                    ? "bg-purple-800 text-white"
                    : "text-gray-400 hover:bg-white/10 hover:text-white"
                }`
              }>
              <Icon size={20} />
              <p className="text-sm font-medium">{item.name}</p>
              </NavLink>
          )
        })
      }
      </div>
      <div className="flex flex-col gap-2 border-t border-white/10 pt-40">
        {
          userMenu.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.path} to={item.path}
               className="flex items-center gap-3 px-3 py-3 rounded-lg text-gray-400 hover:bg-white/10 hover:text-white transition-all"
               >
                <Icon size={20}/>
                <p className="text-sm font-medium">{item.name}</p>
              </NavLink>
            )
          })
        }
      </div>
      </div>
    </div>
  )
}

export default Sidebar;
