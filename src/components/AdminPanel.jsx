import { useMemo, useState } from 'react';
import { Eye, ImageUp, Lock, LogOut, RefreshCw, Save, Shield } from 'lucide-react';
import { getSchoolContent, isAdminLoggedIn, loginAdmin, logoutAdmin, saveSchoolContent } from '../contentStore';

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

async function readImage(file, maxWidth = 1400) {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please upload a valid image file.');
  }

  if (/heic|heif/i.test(file.type) || /\.(heic|heif)$/i.test(file.name)) {
    throw new Error('HEIC images are not supported here. Please upload JPG, PNG, or WebP.');
  }

  const src = await fileToDataUrl(file);
  const image = await loadImage(src);
  const scale = Math.min(1, maxWidth / image.width);
  const width = Math.round(image.width * scale);
  const height = Math.round(image.height * scale);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  context.drawImage(image, 0, 0, width, height);

  return canvas.toDataURL('image/jpeg', 0.78);
}

export default function AdminPanel() {
  const [loggedIn, setLoggedIn] = useState(isAdminLoggedIn());
  const [login, setLogin] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [draft, setDraft] = useState(getSchoolContent);
  const [preview, setPreview] = useState(false);
  const [saved, setSaved] = useState('');
  const [activeSection, setActiveSection] = useState('hero');
  const [uploadError, setUploadError] = useState('');

  const previewHeroStyle = useMemo(() => ({ '--hero-image': `url("${draft.hero.image}")` }), [draft.hero.image]);
  const previewAboutStyle = useMemo(() => ({ '--about-image': `url("${draft.about.image}")` }), [draft.about.image]);

  const updateHero = (field, value) => {
    setDraft((current) => ({ ...current, hero: { ...current.hero, [field]: value } }));
    setSaved('');
  };

  const updateAbout = (field, value) => {
    setDraft((current) => ({ ...current, about: { ...current.about, [field]: value } }));
    setSaved('');
  };

  const updateNotice = (index, field, value) => {
    setDraft((current) => ({
      ...current,
      notices: current.notices.map((notice, i) => (i === index ? { ...notice, [field]: value } : notice)),
    }));
    setSaved('');
  };

  const updateFacility = (index, field, value) => {
    setDraft((current) => ({
      ...current,
      facilities: current.facilities.map((facility, i) => (i === index ? { ...facility, [field]: value } : facility)),
    }));
    setSaved('');
  };

  const addFacility = () => {
    setDraft((current) => ({
      ...current,
      facilities: [...current.facilities, { label: 'New Facility', text: 'Add facility description' }],
    }));
    setActiveSection('facilities');
    setSaved('');
  };

  const deleteFacility = (index) => {
    setDraft((current) => ({
      ...current,
      facilities: current.facilities.filter((_, i) => i !== index),
    }));
    setSaved('');
  };

  const addNotice = () => {
    setDraft((current) => ({
      ...current,
      notices: [...current.notices, { date: 'New Date', tag: 'Notice', title: 'New notice title', text: 'Write notice details here.' }],
    }));
    setActiveSection('notices');
    setSaved('');
  };

  const deleteNotice = (index) => {
    setDraft((current) => ({
      ...current,
      notices: current.notices.filter((_, i) => i !== index),
    }));
    setSaved('');
  };

  const updateAchievement = (index, field, value) => {
    setDraft((current) => ({
      ...current,
      achievements: current.achievements.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    }));
    setSaved('');
  };

  const addAchievement = () => {
    setDraft((current) => ({
      ...current,
      achievements: [
        ...current.achievements,
        {
          name: 'Student Name',
          className: 'Class 10',
          exam: 'Final Exams',
          year: '2025-26',
          score: '95%',
          message: 'Congratulations for excellent performance.',
          photo: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=500&q=80',
        },
      ],
    }));
    setActiveSection('achievements');
    setSaved('');
  };

  const deleteAchievement = (index) => {
    setDraft((current) => ({
      ...current,
      achievements: current.achievements.filter((_, i) => i !== index),
    }));
    setSaved('');
  };

  const uploadImage = async (section, file) => {
    if (!file) return;
    try {
      const image = await readImage(file, section === 'hero' ? 1800 : 1200);
      if (section === 'hero') updateHero('image', image);
      if (section === 'about') updateAbout('image', image);
      setUploadError('');
    } catch (error) {
      setUploadError(error.message || 'Image upload failed. Please try a JPG, PNG, or WebP image.');
    }
  };

  const uploadAchievementImage = async (index, file) => {
    if (!file) return;
    try {
      const photo = await readImage(file, 900);
      updateAchievement(index, 'photo', photo);
      setActiveSection('achievements');
      setUploadError('');
    } catch (error) {
      setUploadError(error.message || 'Image upload failed. Please try a JPG, PNG, or WebP image.');
    }
  };

  const submitLogin = (event) => {
    event.preventDefault();
    if (loginAdmin(login.email, login.password)) {
      setLoggedIn(true);
      setLoginError('');
      return;
    }
    setLoginError('Invalid admin credential. Use admin@apsp.school / admin123 for this local version.');
  };

  const confirmUpdate = () => {
    try {
      saveSchoolContent(draft);
      setPreview(false);
      setUploadError('');
      setSaved('Updated successfully. Open Home to see the live changes.');
    } catch {
      setUploadError('Could not save because browser storage is full. Use smaller images or remove a few uploaded images.');
    }
  };

  if (!loggedIn) {
    return (
      <main className="admin-shell">
        <section className="admin-login card">
          <div className="admin-lock"><Lock size={30} /></div>
          <h1>Admin Login</h1>
          <p>Login to update photos, hero content, facilities, and notices without editing code.</p>

          <form onSubmit={submitLogin} className="admin-form">
            <label>
              Email
              <input className="field" value={login.email} onChange={(e) => setLogin({ ...login, email: e.target.value })} placeholder="admin@apsp.school" />
            </label>
            <label>
              Password
              <input className="field" type="password" value={login.password} onChange={(e) => setLogin({ ...login, password: e.target.value })} placeholder="admin123" />
            </label>
            {loginError && <p className="error-text">{loginError}</p>}
            <button className="btn btn-primary" type="submit">Login</button>
          </form>

          <div className="admin-auth-note">
            <Shield size={16} />
            Google login and forgot password will be connected after adding Firebase credentials.
          </div>
          <button className="admin-link-button" type="button">Forgot password with Google: Firebase setup pending</button>
        </section>
      </main>
    );
  }

  return (
    <main className="admin-shell">
      <header className="admin-topbar">
        <div>
          <span className="section-kicker">School CMS</span>
          <h1>Update Website Content</h1>
        </div>
        <div className="admin-actions">
          <a className="btn btn-outline" href="/">Home</a>
          <button className="btn btn-outline" type="button" onClick={() => { logoutAdmin(); setLoggedIn(false); }}>
            <LogOut size={17} /> Logout
          </button>
        </div>
      </header>

      <div className="admin-grid">
        <section className={`card admin-editor ${activeSection === 'hero' ? 'active-editor' : ''}`} onFocus={() => setActiveSection('hero')} onClick={() => setActiveSection('hero')}>
          <h2>Hero Section</h2>
          <div className="image-compare">
            <div>
              <span>Present Hero Image</span>
              <img src={getSchoolContent().hero.image} alt="Current hero" />
            </div>
            <div>
              <span>Draft Hero Image</span>
              <img src={draft.hero.image} alt="Draft hero" />
            </div>
          </div>
          <label>Small Heading<input className="field" value={draft.hero.kicker} onChange={(e) => updateHero('kicker', e.target.value)} /></label>
          <label>School Name<input className="field" value={draft.hero.title} onChange={(e) => updateHero('title', e.target.value)} /></label>
          <label>Tagline<textarea className="field" rows={4} value={draft.hero.tagline} onChange={(e) => updateHero('tagline', e.target.value)} /></label>
          <div className="admin-two">
            <label>Primary Button<input className="field" value={draft.hero.primaryButton} onChange={(e) => updateHero('primaryButton', e.target.value)} /></label>
            <label>Secondary Button<input className="field" value={draft.hero.secondaryButton} onChange={(e) => updateHero('secondaryButton', e.target.value)} /></label>
          </div>
          <label>Panel Title<input className="field" value={draft.hero.panelTitle} onChange={(e) => updateHero('panelTitle', e.target.value)} /></label>
          <label>Hero Notice<input className="field" value={draft.hero.notice} onChange={(e) => updateHero('notice', e.target.value)} /></label>
          <label className="file-field">
            <ImageUp size={18} /> Upload Hero Image
            <input type="file" accept="image/*" onChange={(e) => uploadImage('hero', e.target.files?.[0])} />
          </label>
          <p className="upload-hint">Use JPG, PNG, or WebP. Large images are automatically compressed before saving.</p>
        </section>

        <section className={`card admin-editor ${activeSection === 'about' ? 'active-editor' : ''}`} onFocus={() => setActiveSection('about')} onClick={() => setActiveSection('about')}>
          <h2>About Section</h2>
          <div className="image-compare">
            <div>
              <span>Present About Image</span>
              <img src={getSchoolContent().about.image} alt="Current about" />
            </div>
            <div>
              <span>Draft About Image</span>
              <img src={draft.about.image} alt="Draft about" />
            </div>
          </div>
          <label>Small Heading<input className="field" value={draft.about.kicker} onChange={(e) => updateAbout('kicker', e.target.value)} /></label>
          <label>Title<input className="field" value={draft.about.title} onChange={(e) => updateAbout('title', e.target.value)} /></label>
          <label>Description<textarea className="field" rows={5} value={draft.about.text} onChange={(e) => updateAbout('text', e.target.value)} /></label>
          <div className="admin-two">
            <label>Badge Title<input className="field" value={draft.about.badgeTitle} onChange={(e) => updateAbout('badgeTitle', e.target.value)} /></label>
            <label>Badge Text<input className="field" value={draft.about.badgeText} onChange={(e) => updateAbout('badgeText', e.target.value)} /></label>
          </div>
          <label className="file-field">
            <ImageUp size={18} /> Upload About Image
            <input type="file" accept="image/*" onChange={(e) => uploadImage('about', e.target.files?.[0])} />
          </label>
          <p className="upload-hint">Use JPG, PNG, or WebP. Large images are automatically compressed before saving.</p>
        </section>

        <section className={`card admin-editor ${activeSection === 'facilities' ? 'active-editor' : ''}`} onFocus={() => setActiveSection('facilities')} onClick={() => setActiveSection('facilities')}>
          <div className="admin-section-title">
            <h2>Facilities</h2>
            <button className="mini-add" type="button" onClick={addFacility}>Add Facility</button>
          </div>
          {draft.facilities.map((facility, index) => (
            <div className="admin-repeat" key={index}>
              <input className="field" value={facility.label} onChange={(e) => updateFacility(index, 'label', e.target.value)} />
              <input className="field" value={facility.text} onChange={(e) => updateFacility(index, 'text', e.target.value)} />
              <button className="mini-delete" type="button" onClick={() => deleteFacility(index)}>Delete</button>
            </div>
          ))}
        </section>

        <section className={`card admin-editor ${activeSection === 'notices' ? 'active-editor' : ''}`} onFocus={() => setActiveSection('notices')} onClick={() => setActiveSection('notices')}>
          <div className="admin-section-title">
            <h2>Notice Board</h2>
            <button className="mini-add" type="button" onClick={addNotice}>Add Notice</button>
          </div>
          {draft.notices.map((notice, index) => (
            <div className="admin-notice-edit" key={index}>
              <div className="admin-three">
                <input className="field" value={notice.date} onChange={(e) => updateNotice(index, 'date', e.target.value)} />
                <input className="field" value={notice.tag} onChange={(e) => updateNotice(index, 'tag', e.target.value)} />
                <input className="field" value={notice.title} onChange={(e) => updateNotice(index, 'title', e.target.value)} />
              </div>
              <textarea className="field" rows={3} value={notice.text} onChange={(e) => updateNotice(index, 'text', e.target.value)} />
              <button className="mini-delete" type="button" onClick={() => deleteNotice(index)}>Delete Notice</button>
            </div>
          ))}
        </section>

        <section className={`card admin-editor admin-wide ${activeSection === 'achievements' ? 'active-editor' : ''}`} onFocus={() => setActiveSection('achievements')} onClick={() => setActiveSection('achievements')}>
          <div className="admin-section-title">
            <div>
              <h2>Toppers / Achievements</h2>
              <p>Add academic year toppers with photo, score, class, and exam type.</p>
            </div>
            <button className="mini-add" type="button" onClick={addAchievement}>Add Topper</button>
          </div>

          <div className="achievement-editor-grid">
            {draft.achievements.map((student, index) => (
              <div className="achievement-editor" key={index}>
                <img src={student.photo} alt={`${student.name} preview`} />
                <label className="file-field compact">
                  <ImageUp size={16} /> Update Photo
                  <input type="file" accept="image/*" onChange={(e) => uploadAchievementImage(index, e.target.files?.[0])} />
                </label>
                <div className="admin-two">
                  <input className="field" value={student.name} onChange={(e) => updateAchievement(index, 'name', e.target.value)} placeholder="Student name" />
                  <input className="field" value={student.score} onChange={(e) => updateAchievement(index, 'score', e.target.value)} placeholder="Score" />
                </div>
                <div className="admin-three equal">
                  <input className="field" value={student.className} onChange={(e) => updateAchievement(index, 'className', e.target.value)} placeholder="Class" />
                  <input className="field" value={student.exam} onChange={(e) => updateAchievement(index, 'exam', e.target.value)} placeholder="Exam" />
                  <input className="field" value={student.year} onChange={(e) => updateAchievement(index, 'year', e.target.value)} placeholder="Year" />
                </div>
                <textarea className="field" rows={3} value={student.message} onChange={(e) => updateAchievement(index, 'message', e.target.value)} placeholder="Congratulation message" />
                <button className="mini-delete" type="button" onClick={() => deleteAchievement(index)}>Delete Topper</button>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="admin-savebar card">
        <div>
          <strong>Preview before updating</strong>
          <p>Click Preview to see the new hero and about images/text. Confirm Update will publish it to the live page.</p>
          {uploadError && <p className="error-text mt-2">{uploadError}</p>}
          {saved && <p className="success-inline">{saved}</p>}
        </div>
        <div className="admin-actions">
          <button className="btn btn-outline" type="button" onClick={() => { setDraft(getSchoolContent()); setSaved('Draft reset to current live content.'); }}>
            <RefreshCw size={17} /> Reset Draft
          </button>
          <button className="btn btn-outline" type="button" onClick={() => setPreview(true)}>
            <Eye size={17} /> Preview
          </button>
          <button className="btn btn-primary" type="button" onClick={confirmUpdate}>
            <Save size={17} /> Confirm Update
          </button>
        </div>
      </div>

      {preview && (
        <div className="preview-backdrop" role="dialog" aria-modal="true">
          <div className="preview-modal">
            <div className="preview-header">
              <div>
                <span className="section-kicker">Preview</span>
                <h2>Confirm how the update will look</h2>
              </div>
              <button className="btn btn-outline" type="button" onClick={() => setPreview(false)}>Edit Again</button>
            </div>

            <section className="hero-preview" style={previewHeroStyle}>
              <div>
                <p>{draft.hero.kicker}</p>
                <h1>{draft.hero.title}</h1>
                <span>{draft.hero.tagline}</span>
              </div>
            </section>

            <section className="about-preview" style={previewAboutStyle}>
              <div className="about-preview-image" />
              <div>
                <p>{draft.about.kicker}</p>
                <h3>{draft.about.title}</h3>
                <span>{draft.about.text}</span>
              </div>
            </section>

            <div className="preview-footer">
              <button className="btn btn-outline" type="button" onClick={() => setPreview(false)}>Cancel / Edit Again</button>
              <button className="btn btn-primary" type="button" onClick={confirmUpdate}>Confirm Update</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
