export const services = [
  { id: "svc-1", name: "Strategy Consultation", duration: 60, price: 120, status: "Active" },
  { id: "svc-2", name: "Follow-up Appointment", duration: 30, price: 65, status: "Active" },
  { id: "svc-3", name: "Premium Care Session", duration: 90, price: 180, status: "Inactive" }
];

export const staff = [
  { id: "st-1", name: "Avery Cole", role: "Lead Specialist", email: "avery@example.com", services: ["Strategy Consultation"], hours: "Mon-Fri, 9:00-17:00" },
  { id: "st-2", name: "Noor Patel", role: "Senior Advisor", email: "noor@example.com", services: ["Follow-up Appointment"], hours: "Tue-Sat, 10:00-18:00" },
  { id: "st-3", name: "Mika Chen", role: "Guest Expert", email: "mika@example.com", services: ["Premium Care Session"], hours: "Wed-Fri, 12:00-19:00" }
];

export const bookings = [
  { id: "BK-1042", customer: "Jordan Lee", service: "Strategy Consultation", staff: "Avery Cole", date: "Today, 09:30", status: "Confirmed", amount: 120 },
  { id: "BK-1043", customer: "Sam Rivera", service: "Follow-up Appointment", staff: "Noor Patel", date: "Today, 11:00", status: "Pending", amount: 65 },
  { id: "BK-1044", customer: "Taylor Morgan", service: "Premium Care Session", staff: "Mika Chen", date: "Tomorrow, 14:30", status: "Completed", amount: 180 },
  { id: "BK-1045", customer: "Riley Stone", service: "Strategy Consultation", staff: "Any staff", date: "Fri, 16:00", status: "Cancelled", amount: 120 }
];

export const weeklyBookings = [
  { day: "Mon", bookings: 16 },
  { day: "Tue", bookings: 21 },
  { day: "Wed", bookings: 18 },
  { day: "Thu", bookings: 27 },
  { day: "Fri", bookings: 24 },
  { day: "Sat", bookings: 12 },
  { day: "Sun", bookings: 8 }
];

export const revenueByService = [
  { name: "Consultation", revenue: 5200 },
  { name: "Follow-up", revenue: 3100 },
  { name: "Premium Care", revenue: 4600 }
];

export const statusColors: Record<string, string> = {
  Pending: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  Confirmed: "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300",
  Cancelled: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
  Completed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  Active: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  Inactive: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
};
