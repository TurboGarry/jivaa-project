export const demoOrders = [
  { id: "JIV-1042", userId: "demo-client", date: "2026-11-18", products: "CloudSoft Baby Diapers × 1", items: [{ productId: "b1", quantity: 1 }], total: "₹499", payment: "Paid", delivery: "Out for delivery" },
  { id: "JIV-1031", userId: "demo-client", date: "2026-11-10", products: "CareFresh Adult Wipes × 2", items: [{ productId: "a3", quantity: 2 }], total: "₹498", payment: "Paid", delivery: "Delivered" },
  { id: "JIV-1019", userId: "demo-client", date: "2026-10-29", products: "Nurture Baby Lotion × 1", items: [{ productId: "b5", quantity: 1 }], total: "₹299", payment: "Paid", delivery: "Delivered" },
  { id: "JIV-1007", userId: "demo-client", date: "2026-10-12", products: "DryGuard Bed Pads × 1", items: [{ productId: "a5", quantity: 1 }], total: "₹349", payment: "Paid", delivery: "Delivered" },
];

export const clientActivities = [
  { id: "activity-1", title: "Order JIV-1042 is out for delivery", detail: "Your care essentials are on their way.", time: "Today", done: true },
  { id: "activity-2", title: "Household verification is ready to review", detail: "Complete the mock verification step before matching.", time: "Yesterday", done: false },
  { id: "activity-3", title: "Welcome to Jivaa", detail: "Your client account was created successfully.", time: "Nov 18", done: true },
];

export const caregiverActivities = [
  { id: "caregiver-activity-1", title: "Verification profile updated", detail: "Your mock verification status is ready for review.", time: "Today", done: true },
  { id: "caregiver-activity-2", title: "Availability preferences saved", detail: "Operations will use these preferences during matching.", time: "Yesterday", done: true },
];

export const adminActivities = [
  { id: "admin-activity-1", title: "Care request queue refreshed", detail: "New and updated requests are ready for review.", time: "Today", done: true },
  { id: "admin-activity-2", title: "Verification review reminder", detail: "Review pending caregiver profiles before proposing a match.", time: "Yesterday", done: false },
];
