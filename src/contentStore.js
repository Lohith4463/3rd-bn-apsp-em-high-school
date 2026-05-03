export const DEFAULT_CONTENT = {
  hero: {
    kicker: 'Kakinada, Andhra Pradesh',
    title: '3rd BN APSP EM High School',
    tagline: 'A disciplined campus where academic confidence, character, and leadership are shaped through purposeful routines and modern learning.',
    primaryButton: 'Apply Now',
    secondaryButton: 'Explore',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1800&q=80',
    panelTitle: 'Discipline. Knowledge. Service.',
    notice: 'Admissions open for the new academic year',
  },
  about: {
    kicker: 'About Our School',
    title: 'A disciplined environment for meaningful learning.',
    text: '3rd BN APSP EM High School, Kakinada, serves students with a balanced focus on academic strength, personal discipline, communication skills, sports, and civic values. The school culture is organized, safe, and supportive so every child can grow with confidence.',
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80',
    badgeTitle: 'APSP',
    badgeText: 'Campus discipline with caring guidance',
  },
  facilities: [
    { label: 'Science Lab', text: 'Experiment-led science learning' },
    { label: 'Library', text: 'Reading space and reference books' },
    { label: 'Sports Ground', text: 'Games, fitness, and drills' },
    { label: 'Transport', text: 'Safer daily commute support' },
  ],
  notices: [
    { date: 'May 10', tag: 'Admissions', title: 'Admission applications are open', text: 'Parents can submit the online enquiry form for Nursery to Class 10.' },
    { date: 'May 17', tag: 'Meeting', title: 'Parent-teacher interaction', text: 'Class teachers will meet parents to discuss progress and attendance.' },
    { date: 'Jun 05', tag: 'Exams', title: 'Periodic assessment begins', text: 'Students should follow the published timetable and revision plan.' },
  ],
  achievements: [
    {
      name: 'School Topper',
      className: 'Class 10',
      exam: 'Final Exams',
      year: '2025-26',
      score: '98%',
      message: 'Congratulations for outstanding academic excellence.',
      photo: 'https://images.unsplash.com/photo-1491308056676-205b7c9a7dc1?auto=format&fit=crop&w=500&q=80',
    },
    {
      name: 'Merit Achiever',
      className: 'Class 9',
      exam: 'Half Yearly',
      year: '2025-26',
      score: '96%',
      message: 'Recognized for consistent performance and discipline.',
      photo: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=500&q=80',
    },
    {
      name: 'Academic Star',
      className: 'Class 8',
      exam: 'Summative Assessment',
      year: '2025-26',
      score: '95%',
      message: 'Celebrated for dedication, focus, and steady improvement.',
      photo: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=500&q=80',
    },
  ],
};

const STORAGE_KEY = 'apsp-school-content';
const ADMIN_KEY = 'apsp-admin-session';
const EVENT_NAME = 'school-content-updated';

export function getSchoolContent() {
  if (typeof window === 'undefined') return DEFAULT_CONTENT;

  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    return {
      ...DEFAULT_CONTENT,
      ...saved,
      hero: { ...DEFAULT_CONTENT.hero, ...(saved?.hero || {}) },
      about: { ...DEFAULT_CONTENT.about, ...(saved?.about || {}) },
      facilities: saved?.facilities || DEFAULT_CONTENT.facilities,
      notices: saved?.notices || DEFAULT_CONTENT.notices,
      achievements: saved?.achievements || DEFAULT_CONTENT.achievements,
    };
  } catch {
    return DEFAULT_CONTENT;
  }
}

export function saveSchoolContent(nextContent) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextContent));
  window.dispatchEvent(new Event(EVENT_NAME));
}

export function subscribeToSchoolContent(callback) {
  window.addEventListener(EVENT_NAME, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(EVENT_NAME, callback);
    window.removeEventListener('storage', callback);
  };
}

export function isAdminLoggedIn() {
  return typeof window !== 'undefined' && window.sessionStorage.getItem(ADMIN_KEY) === 'true';
}

export function loginAdmin(email, password) {
  const ok = email.trim().toLowerCase() === 'admin@apsp.school' && password === 'admin123';
  if (ok) window.sessionStorage.setItem(ADMIN_KEY, 'true');
  return ok;
}

export function logoutAdmin() {
  window.sessionStorage.removeItem(ADMIN_KEY);
}
