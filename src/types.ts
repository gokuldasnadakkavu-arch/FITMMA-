export interface Member {
  id: string;
  name: string;
  age: number;
  gender: string;
  mobile: string;
  email: string;
  healthInfo: string;
  membershipType: 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Annual';
  status: 'Active' | 'Pending' | 'Expired';
  joinedDate: string;
  activePlanId?: string;
  attendanceCount: number;
  progressHistory: {
    date: string;
    weight: number; // in kg
    bodyFat: number; // in %
    strengthScore: number; // 1-100 scale
    mmaScore: number; // 1-100 scale
  }[];
}

export interface AttendanceLog {
  id: string;
  memberMobile: string;
  memberName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM AM/PM
  workoutType: string;
}

export interface GymEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  category: 'Challenge' | 'Competition' | 'Workshop' | 'Community';
  pointsReward?: number;
  spotsLeft: number;
  registeredMobiles: string[];
}

export interface GalleryItem {
  id: string;
  category: 'interior' | 'transformation' | 'session' | 'event';
  url: string;
  caption: string;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  tier: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  durationWeeks: number;
  frequency: string;
  focus: string[];
  schedule: {
    day: string;
    exercises: { name: string; sets: string; reps: string }[];
  }[];
}
