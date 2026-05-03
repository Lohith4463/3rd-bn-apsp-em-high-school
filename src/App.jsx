import './index.css';

import ErrorBoundary            from './components/ErrorBoundary';
import ScrollProgress           from './components/ScrollProgress';
import Navbar                   from './components/Navbar';
import Hero                     from './components/Hero';
import About                    from './components/About';
import Academics                from './components/Academics';
import Facilities               from './components/Facilities';
import DisciplineActivities     from './components/DisciplineActivities';
import Notices                  from './components/Notices';
import Achievements             from './components/Achievements';
import AdmissionForm            from './components/AdmissionForm';
import Contact                  from './components/Contact';
import Footer                   from './components/Footer';
import AdminPanel               from './components/AdminPanel';

export default function App() {
  if (window.location.pathname.startsWith('/admin')) {
    return <AdminPanel />;
  }

  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main>
        <ErrorBoundary><Hero /></ErrorBoundary>
        <ErrorBoundary><About /></ErrorBoundary>
        <ErrorBoundary><Academics /></ErrorBoundary>
        <ErrorBoundary><Facilities /></ErrorBoundary>
        <ErrorBoundary><DisciplineActivities /></ErrorBoundary>
        <ErrorBoundary><Notices /></ErrorBoundary>
        <ErrorBoundary><Achievements /></ErrorBoundary>
        <ErrorBoundary><AdmissionForm /></ErrorBoundary>
        <ErrorBoundary><Contact /></ErrorBoundary>
      </main>

      <Footer />
    </>
  );
}
