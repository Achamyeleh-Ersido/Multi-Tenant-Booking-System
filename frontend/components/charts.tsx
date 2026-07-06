"use client";

import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { revenueByService, services, weeklyBookings } from "@/lib/data";

const colors = ["#6366F1", "#8B5CF6", "#10B981", "#F59E0B"];

export function WeeklyBookingsChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={weeklyBookings}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="bookings" fill="#6366F1" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function AnalyticsCharts() {
  const line = weeklyBookings.map((item, index) => ({ ...item, revenue: revenueByService[index % 3].revenue / 100 }));
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <div className="card p-5"><h2 className="font-bold">Bookings over time</h2><ResponsiveContainer width="100%" height={260}><LineChart data={line}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="day" /><YAxis /><Tooltip /><Line type="monotone" dataKey="bookings" stroke="#6366F1" strokeWidth={3} /></LineChart></ResponsiveContainer></div>
      <div className="card p-5"><h2 className="font-bold">Most booked services</h2><ResponsiveContainer width="100%" height={260}><PieChart><Pie data={services} dataKey="duration" nameKey="name" outerRadius={95}>{services.map((_, index) => <Cell key={index} fill={colors[index]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>
      <div className="card p-5"><h2 className="font-bold">Busiest hours heatmap</h2><div className="mt-6 grid grid-cols-4 gap-3">{["8 AM","9 AM","10 AM","11 AM","1 PM","2 PM","3 PM","4 PM"].map((hour, index) => <div key={hour} className="rounded-xl bg-indigo-100 p-4 text-center text-sm font-bold text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200" style={{ opacity: 0.45 + index / 14 }}>{hour}</div>)}</div></div>
      <div className="card p-5"><h2 className="font-bold">Revenue by service</h2><ResponsiveContainer width="100%" height={260}><BarChart data={revenueByService}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="revenue" fill="#10B981" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div>
    </div>
  );
}
