import { BookOpen, Users, IndianRupee, UserRoundClock } from "lucide-react";
export const stats = [
  {
    title: "Total Students",
    value: 1250,
    growth: "+12%",
    icon : Users
  },
  {
    title: "Total Courses",
    value: 35,
    growth: "+5%",
    icon : BookOpen
  },
  {
    title: "Total Revenue",
    value: "₹2,50,000",
    growth: "+18%",
    icon : IndianRupee
  },
  {
    title: "Active Students",
    value: 980,
    growth: "+10%",
    icon : UserRoundClock
  }
];

export const enrollmentData = [
  { month: "Jan", students: 120 },
  { month: "Feb", students: 180 },
  { month: "Mar", students: 150 },
  { month: "Apr", students: 240 },
  { month: "May", students: 210 },
  { month: "Jun", students: 300 },
];

export const revenueData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 18000 },
  { month: "Mar", revenue: 15000 },
  { month: "Apr", revenue: 25000 },
  { month: "May", revenue: 22000 },
  { month: "Jun", revenue: 32000 },
];

export const activities = [
  {
    id: 1,
    name: "Rahul Sharma",
    action: "enrolled in",
    target: "React Development",
    time: "5 minutes ago",
    type: "enrollment",
  },
  {
    id: 2,
    name: "Priya Singh",
    action: "registered as a new student",
    target: "",
    time: "20 minutes ago",
    type: "registration",
  },
  {
    id: 3,
    name: "Amit Kumar",
    action: "completed",
    target: "JavaScript Course",
    time: "1 hour ago",
    type: "completion",
  },
  {
    id: 4,
    name: "Neha Verma",
    action: "made a payment for",
    target: "UI/UX Design",
    time: "2 hours ago",
    type: "payment",
  },
];

export const topCourses = [
  {
    id: 1,
    name: "React Development",
    instructor: "John Smith",
    students: 450,
    category: "Development",
    color: "bg-blue-100 text-blue-600",
    rating : 4.8,
  },
  {
    id: 2,
    name: "UI/UX Design",
    instructor: "Sarah Wilson",
    students: 380,
    category: "Design",
    color: "bg-purple-100 text-purple-600",
    rating : 4.5,
  },
  {
    id: 3,
    name: "JavaScript",
    instructor: "David Miller",
    students: 320,
    category: "Development",
    color: "bg-yellow-100 text-yellow-700",
    rating : 4.2,
  },
  {
    id: 4,
    name: "Node.js Backend",
    instructor: "Alex Brown",
    students: 280,
    category: "Development",
    color: "bg-green-100 text-green-600",
    rating : 4.0,
  },
];