import { WorkoutPlan, GymEvent, GalleryItem, Member } from './types';

// Paths to static and premium assets
export const HERO_IMAGE = '/src/assets/images/fitmma_hero_1780124346880.png';
export const GYM_INTERIOR_IMAGE = '/src/assets/images/fitmma_gym_1780124370127.png';
export const LOGO_IMAGE = '/logo.png';
export const EMBLEM_IMAGE = '/emblem.png';

export interface ProgramCategory {
  title: string;
  description: string;
  iconName: string;
  items: string[];
}

export const PROGRAM_CATEGORIES: ProgramCategory[] = [
  {
    title: 'Fitness Training',
    description: 'Transform your body with targeted metabolic and structural strength programs.',
    iconName: 'Dumbbell',
    items: ['Beginner Fitness', 'Strength Training', 'Functional Training', 'Weight Loss Programs'],
  },
  {
    title: 'Martial Arts',
    description: 'Master combat skills, build real confidence, and practice self-defense drills.',
    iconName: 'Shield',
    items: ['MMA Training', 'Self-Defense', 'Kickboxing', 'Fitness Combat Training'],
  },
  {
    title: 'Special Programs',
    description: 'Custom courses tailored for age, physical group, and dedicated 1-on-1 focus.',
    iconName: 'Award',
    items: ["Women's Fitness", "Student Fitness", "Senior Fitness", 'Personal Training'],
  },
];

export const WORKOUT_PLANS: WorkoutPlan[] = [
  {
    id: 'plan-beginner',
    name: 'Foundation Builder',
    tier: 'Beginner',
    description: 'Establish full-body physical competence, dynamic range of motion, and base-level alignment.',
    durationWeeks: 4,
    frequency: '3 Days a Week',
    focus: ['Full Body Workouts', 'Mobility Training', 'Basic Strength Development'],
    schedule: [
      {
        day: 'Monday (Full Body A)',
        exercises: [
          { name: 'Goblet Squats', sets: '3', reps: '10' },
          { name: 'Incline Push-ups', sets: '3', reps: '12' },
          { name: 'Dumbbell Rows', sets: '3', reps: '10' },
          { name: 'Plank Hold', sets: '3', reps: '45 sec' },
        ],
      },
      {
        day: 'Wednesday (Mobility & Core)',
        exercises: [
          { name: 'Cat-Cow Stretch', sets: '2', reps: '12' },
          { name: 'Decline Bodyweight Squat', sets: '3', reps: '15' },
          { name: 'Bird Dog', sets: '3', reps: '10 per side' },
          { name: 'Dead Bug', sets: '3', reps: '12' },
        ],
      },
      {
        day: 'Friday (Full Body B)',
        exercises: [
          { name: 'Romanian Deadlifts (Light)', sets: '3', reps: '12' },
          { name: 'Dumbbell Overhead Press', sets: '3', reps: '10' },
          { name: 'Lat Pulldowns', sets: '3', reps: '10' },
          { name: 'Glute Bridges', sets: '3', reps: '15' },
        ],
      },
    ],
  },
  {
    id: 'plan-intermediate',
    name: 'Strength & Hypertrophy',
    tier: 'Intermediate',
    description: 'Grow muscle density, reinforce cardiovascular stamina, and expand training volume.',
    durationWeeks: 8,
    frequency: '4 Days a Week',
    focus: ['Muscle Building', 'Endurance Training', 'Functional Fitness'],
    schedule: [
      {
        day: 'Monday (Upper Body Push)',
        exercises: [
          { name: 'Barbell Bench Press', sets: '4', reps: '8' },
          { name: 'Overhead Barbell Press', sets: '3', reps: '8' },
          { name: 'Incline Dumbbell Flyes', sets: '3', reps: '10' },
          { name: 'Tricep Rope Pushdowns', sets: '3', reps: '12' },
        ],
      },
      {
        day: 'Tuesday (Lower Body Quad Focus)',
        exercises: [
          { name: 'Barbell Back Squats', sets: '4', reps: '6' },
          { name: 'Romanian Deadlifts', sets: '4', reps: '8' },
          { name: 'Bulgarian Split Squats', sets: '3', reps: '10 per leg' },
          { name: 'Calf Raises', sets: '4', reps: '15' },
        ],
      },
      {
        day: 'Thursday (Upper Body Pull)',
        exercises: [
          { name: 'Barbell Rows', sets: '4', reps: '8' },
          { name: 'Pull-Ups / Lat Pulldown', sets: '4', reps: '8-10' },
          { name: 'Dumbbell Hammer Curls', sets: '3', reps: '12' },
          { name: 'Face Pulls', sets: '3', reps: '15' },
        ],
      },
      {
        day: 'Friday (Conditioning & Core)',
        exercises: [
          { name: 'Kettlebell Swings', sets: '4', reps: '20' },
          { name: 'Hanging Leg Raises', sets: '3', reps: '12' },
          { name: 'Russian Twists (Weighted)', sets: '3', reps: '20' },
          { name: 'Battle Rope Slams', sets: '4', reps: '30 sec' },
        ],
      },
    ],
  },
  {
    id: 'plan-advanced',
    name: 'MMA Performance Catalyst',
    tier: 'Advanced',
    description: 'Ultimate power output, rotational endurance, and martial athletic functional conditioning.',
    durationWeeks: 12,
    frequency: '5 Days a Week',
    focus: ['Strength & Conditioning', 'MMA Performance Training', 'Athletic Development'],
    schedule: [
      {
        day: 'Monday (Max Strength)',
        exercises: [
          { name: 'Deadlifts', sets: '5', reps: '3-5' },
          { name: 'Weighted Pull-Ups', sets: '4', reps: '6' },
          { name: 'Weighted Dips', sets: '4', reps: '6' },
          { name: 'Ab Wheel Rollouts', sets: '3', reps: '12' },
        ],
      },
      {
        day: 'Tuesday (Striking & Power Endurance)',
        exercises: [
          { name: 'Heavy Bag Rounds', sets: '5', reps: '3 mins (1 min rest)' },
          { name: 'Medicinal Ball Rotational Slams', sets: '4', reps: '10 per side' },
          { name: 'Plyometric Push-Ups', sets: '4', reps: '8' },
          { name: 'Box Jumps', sets: '4', reps: '10' },
        ],
      },
      {
        day: 'Wednesday (Grappling & Isometric Core)',
        exercises: [
          { name: 'Takedown Drills', sets: '5', reps: '5 mins' },
          { name: 'Sandbag Carries', sets: '4', reps: '50 meters' },
          { name: 'Farmer Walks', sets: '4', reps: '50 meters' },
          { name: 'Sled Pushes', sets: '4', reps: '25 meters max weight' },
        ],
      },
      {
        day: 'Thursday (Explosive Capacity)',
        exercises: [
          { name: 'Power Cleans', sets: '5', reps: '3' },
          { name: 'Thrusters (Barbell)', sets: '4', reps: '6' },
          { name: 'Airdyne Bike Sprints', sets: '6', reps: '30 sec sprint / 30 sec active' },
          { name: 'L-Sit Hold', sets: '3', reps: 'Max duration' },
        ],
      },
      {
        day: 'Friday (Active Combat Conditioning)',
        exercises: [
          { name: 'Shadowboxing with band resistance', sets: '4', reps: '3 mins' },
          { name: 'Sprawl-to-Jump Drills', sets: '4', reps: '15' },
          { name: 'Kettlebell Clean & Press', sets: '4', reps: '8 per side' },
          { name: 'Plank to Side plank dynamic rotation', sets: '3', reps: '2 mins' },
        ],
      },
    ],
  },
];

export const EVENTS: GymEvent[] = [
  {
    id: 'evt-1',
    title: 'FiTMMA Summer Showdown',
    description: 'Our annual fitness challenge measuring deadlift quotas, sparring posture, and raw metabolic endurance capacity. Open to all categories.',
    date: '2026-06-15',
    time: '08:00 AM',
    category: 'Competition',
    pointsReward: 500,
    spotsLeft: 12,
    registeredMobiles: [],
  },
  {
    id: 'evt-2',
    title: 'Muay Thai Clinching Workshop',
    description: 'Learn close-range dominance, neck leverage, posture destruction, and defensive elbow protection with Master Devdas.',
    date: '2026-06-22',
    time: '10:00 AM',
    category: 'Workshop',
    pointsReward: 250,
    spotsLeft: 8,
    registeredMobiles: [],
  },
  {
    id: 'evt-3',
    title: '12-Hour Non-stop Spar-a-Thon',
    description: 'A community fundraising sports event. Jump in for 3-minute friendly sparring segments to support regional athletic scholarships.',
    date: '2026-07-04',
    time: '09:00 AM',
    category: 'Community',
    pointsReward: 300,
    spotsLeft: 30,
    registeredMobiles: [],
  },
  {
    id: 'evt-4',
    title: 'Max Plank Strength Battle',
    description: 'A pure psychological and structural core battle. Last athlete holding a strict active plank walks away with the golden belt.',
    date: '2026-07-10',
    time: '05:30 PM',
    category: 'Challenge',
    pointsReward: 150,
    spotsLeft: 20,
    registeredMobiles: [],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'interior',
    url: GYM_INTERIOR_IMAGE,
    caption: 'Our fully integrated tactical martial arts ring and functional turf area.',
  },
  {
    id: 'gal-2',
    category: 'transformation',
    url: 'https://picsum.photos/seed/trans1/800/600',
    caption: 'Kiran K. - Lost 24kg and gained martial arts agility over 6 months of Personal MMA training.',
  },
  {
    id: 'gal-3',
    category: 'session',
    url: HERO_IMAGE,
    caption: 'Coaches guiding tactical kickboxing sparring combinations during high-intensity combat session.',
  },
  {
    id: 'gal-4',
    category: 'event',
    url: 'https://picsum.photos/seed/event1/800/600',
    caption: 'Trophy ceremony following the regional Boxing tournament Hosted at FiTMMA.',
  },
  {
    id: 'gal-5',
    category: 'interior',
    url: 'https://picsum.photos/seed/interior3/800/600',
    caption: 'Heavy boxing bags line, calibrated for high vibration absorption and intense punching.',
  },
  {
    id: 'gal-6',
    category: 'transformation',
    url: 'https://picsum.photos/seed/trans2/800/600',
    caption: 'Aparna M. - Strengthened core bone density and masterly grasped advanced self-defense mechanics.',
  },
];

export const MOCK_MEMBERS: Member[] = [
  {
    id: 'mem-1',
    name: 'Gokul Das',
    age: 26,
    gender: 'Male',
    mobile: '6238167371',
    email: 'gokuldasnadakkavu@gmail.com',
    healthInfo: 'No prior cardiovascular injuries. Highly active and eager for advanced boxing drills.',
    membershipType: 'Annual',
    status: 'Active',
    joinedDate: '2025-01-10',
    activePlanId: 'plan-advanced',
    attendanceCount: 18,
    progressHistory: [
      { date: '2026-02-01', weight: 75, bodyFat: 14.5, strengthScore: 78, mmaScore: 60 },
      { date: '2026-03-01', weight: 74, bodyFat: 13.8, strengthScore: 82, mmaScore: 68 },
      { date: '2026-04-01', weight: 73.5, bodyFat: 12.9, strengthScore: 85, mmaScore: 75 },
      { date: '2026-05-15', weight: 72, bodyFat: 12.1, strengthScore: 90, mmaScore: 82 },
    ],
  },
  {
    id: 'mem-2',
    name: 'Anjali Nair',
    age: 24,
    gender: 'Female',
    mobile: '9876543210',
    email: 'anjali.nair99@gmail.com',
    healthInfo: 'Minor knee rehabilitation in 2024. Prefers stability and metabolic fat-burning functional training.',
    membershipType: 'Monthly',
    status: 'Active',
    joinedDate: '2026-04-01',
    activePlanId: 'plan-intermediate',
    attendanceCount: 12,
    progressHistory: [
      { date: '2026-04-01', weight: 64, bodyFat: 26.5, strengthScore: 50, mmaScore: 40 },
      { date: '2026-05-01', weight: 62.1, bodyFat: 24.8, strengthScore: 56, mmaScore: 52 },
      { date: '2026-05-25', weight: 61, bodyFat: 23.5, strengthScore: 62, mmaScore: 58 },
    ],
  },
  {
    id: 'mem-3',
    name: 'Rohan Sharma',
    age: 19,
    gender: 'Male',
    mobile: '7766554433',
    email: 'rohan.sharma@student.in',
    healthInfo: 'Aesthetic-seeking beginner student athlete.',
    membershipType: 'Quarterly',
    status: 'Active',
    joinedDate: '2026-05-01',
    activePlanId: 'plan-beginner',
    attendanceCount: 4,
    progressHistory: [
      { date: '2026-05-01', weight: 68, bodyFat: 19.0, strengthScore: 35, mmaScore: 20 },
      { date: '2026-05-28', weight: 68.2, bodyFat: 17.5, strengthScore: 45, mmaScore: 28 },
    ],
  },
];
