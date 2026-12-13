export const careServices = {
  nanny: {
    slug: "nanny",
    title: "Hire a Nanny",
    eyebrow: "Infant & child care",
    description: "Thoughtful in-home support for routines, supervision, play, and the everyday moments that help children thrive.",
    responsibilities: ["Daily supervision and age-appropriate play", "Meal, nap, and school routine support", "Light child-related tidying and communication"],
    image: "https://images.unsplash.com/photo-1602030028438-4b5fd7f6f8b1?auto=format&fit=crop&w=900&q=80",
    accent: "lavender",
  },
  elderly: {
    slug: "elderly",
    title: "Hire an Elderly Attendant",
    eyebrow: "Senior home care",
    description: "Compassionate non-medical assistance for companionship, mobility, routines, and a little more confidence at home.",
    responsibilities: ["Companionship and daily routine support", "Mobility, meal, and appointment assistance", "Family updates and light household help"],
    image: "https://images.unsplash.com/photo-1576765608866-5b51046452be?auto=format&fit=crop&w=900&q=80",
    accent: "mint",
  },
};

export const caregiverProfiles = [
  { id: "demo-caregiver", name: "Demo Caregiver", category: "NANNY", experience: "3 years", skills: ["Toddler routines", "Companionship"], languages: ["English", "Hindi"], availability: "Weekdays · Part-time", serviceArea: "South Bengaluru", verificationStatus: "PENDING", image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=500&q=80" },
  { id: "caregiver-1", name: "Ananya Rao", category: "NANNY", experience: "6 years", skills: ["Infant care", "First aid", "Homework support"], languages: ["English", "Hindi", "Kannada"], availability: "Weekdays · Full-time", serviceArea: "South Bengaluru", verificationStatus: "VERIFIED", image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=500&q=80" },
  { id: "caregiver-2", name: "Meera Joseph", category: "NANNY", experience: "4 years", skills: ["Toddler routines", "Meal prep", "Creative play"], languages: ["English", "Malayalam", "Hindi"], availability: "Weekdays · Part-time", serviceArea: "East Bengaluru", verificationStatus: "UNDER_REVIEW", image: "https://images.unsplash.com/photo-1581579185169-6e8f4b9a1a3d?auto=format&fit=crop&w=500&q=80" },
  { id: "caregiver-3", name: "Rajesh Kumar", category: "ELDERLY_ATTENDANT", experience: "8 years", skills: ["Mobility support", "Companionship", "Meal assistance"], languages: ["English", "Hindi", "Tamil"], availability: "Full-time · Night care", serviceArea: "Central Bengaluru", verificationStatus: "VERIFIED", image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=500&q=80" },
  { id: "caregiver-4", name: "Farah Khan", category: "ELDERLY_ATTENDANT", experience: "5 years", skills: ["Dementia-friendly care", "Household routines", "Companionship"], languages: ["English", "Hindi", "Urdu"], availability: "Weekends · Part-time", serviceArea: "North Bengaluru", verificationStatus: "PENDING", image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80" },
];

export const verificationStates = ["PENDING", "UNDER_REVIEW", "VERIFIED", "REJECTED"];
export const bookingStatuses = ["DRAFT", "SUBMITTED", "VERIFICATION_PENDING", "MATCHING", "PROPOSED", "CONFIRMED", "ACTIVE", "COMPLETED"];
export const shiftLabels = { PART_TIME: "Part-time", FULL_TIME: "Full-time", NIGHT_CARE: "Night care" };
export const categoryLabels = { NANNY: "Nanny", ELDERLY_ATTENDANT: "Elderly attendant" };

export const demoCareRequests = [
  { id: "request-demo", clientId: "demo-client", clientName: "Demo Client", caregiverType: "NANNY", duties: ["Daily supervision", "Meal and nap routine"], ageRange: "TODDLER", location: "South Bengaluru", startDate: "2026-12-01", shiftType: "FULL_TIME", duration: "3 months", specialRequirements: "A calm, play-led routine.", emergencyContact: "Demo household contact", status: "MATCHING", createdAt: "2026-11-20T10:00:00.000Z", proposedCaregiverId: null, clientDecision: null, caregiverDecision: null, attendance: [], feedback: [], complaints: [], replacementRequested: false },
];
