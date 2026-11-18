import { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  UserRound, MapPin, Mail, Briefcase, DollarSign,
  Plus, X, Save, Camera, CheckCircle2
} from 'lucide-react';
import './index.css';

export default function FreelancerProfile() {
  const { user, updateProfile } = useStore();

  const [form, setForm] = useState({
    fullName: user.fullName || '',
    title: user.title || '',
    email: user.email || '',
    location: user.location || '',
    bio: user.bio || '',
    hourlyRate: user.hourlyRate || '',
    skills: user.skills || [],
  });

  const [skillInput, setSkillInput] = useState('');
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSaved(false);
  };

  const addSkill = () => {
    const skill = skillInput.trim();
    if (!skill) return;

    if (form.skills.some((item) => item.toLowerCase() === skill.toLowerCase())) {
      setSkillInput('');
      return;
    }

    setForm((prev) => ({ ...prev, skills: [...prev.skills, skill] }));
    setSkillInput('');
    setSaved(false);
  };

  const removeSkill = (skillToRemove) => {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill !== skillToRemove),
    }));
    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    updateProfile({
      ...form,
      hourlyRate: Number(form.hourlyRate) || 0,
    });

    setSaved(true);
  };

  const initials = form.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <div className="profile-page">
      <div className="profile-page-heading">
        <div>
          <span className="profile-eyebrow">MY ACCOUNT</span>
          <h1>My Profile</h1>
          <p>Manage your professional information and showcase your skills.</p>
        </div>

        <div className="profile-heading-badge">
          <CheckCircle2 size={17} />
          Freelancer Account
        </div>
      </div>

      <form className="profile-form" onSubmit={handleSubmit}>
        <section className="profile-card profile-cover-card">
          <div className="profile-cover"></div>

          <div className="profile-identity">
            <div className="profile-avatar">
              {initials || 'MA'}
              <span className="profile-camera">
                <Camera size={15} />
              </span>
            </div>

            <div className="profile-identity-info">
              <h2>{form.fullName || 'Your Name'}</h2>
              <p>{form.title || 'Add your professional title'}</p>
              <span><MapPin size={14} /> {form.location || 'Add your location'}</span>
            </div>
          </div>
        </section>

        <div className="profile-content-grid">
          <div className="profile-main-column">
            <section className="profile-card profile-section">
              <div className="profile-section-heading">
                <div>
                  <h3>Personal Information</h3>
                  <p>Update your basic account information.</p>
                </div>
                <UserRound size={21} />
              </div>

              <div className="profile-fields-grid">
                <label className="profile-field">
                  <span>Full Name</span>
                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                </label>

                <label className="profile-field">
                  <span>Email Address</span>
                  <div className="profile-input-icon">
                    <Mail size={17} />
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      required
                    />
                  </div>
                </label>

                <label className="profile-field">
                  <span>Professional Title</span>
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="e.g. Frontend Developer"
                  />
                </label>

                <label className="profile-field">
                  <span>Location</span>
                  <div className="profile-input-icon">
                    <MapPin size={17} />
                    <input
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      placeholder="City, Country"
                    />
                  </div>
                </label>
              </div>
            </section>

            <section className="profile-card profile-section">
              <div className="profile-section-heading">
                <div>
                  <h3>About Me</h3>
                  <p>Tell clients what makes you the right person for their project.</p>
                </div>
                <Briefcase size={21} />
              </div>

              <label className="profile-field">
                <span>Professional Bio</span>
                <textarea
                  name="bio"
                  value={form.bio}
                  onChange={handleChange}
                  placeholder="Write a short introduction about your experience, strengths and the services you offer..."
                  rows={6}
                />
                <small>{form.bio.length}/1000 characters</small>
              </label>
            </section>

            <section className="profile-card profile-section">
              <div className="profile-section-heading">
                <div>
                  <h3>Skills & Expertise</h3>
                  <p>Add the skills you want clients to discover.</p>
                </div>
                <CheckCircle2 size={21} />
              </div>

              <div className="profile-skills-list">
                {form.skills.map((skill) => (
                  <span className="profile-skill-tag" key={skill}>
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      aria-label={`Remove ${skill}`}
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))}
                {form.skills.length === 0 && (
                  <p className="profile-empty-skills">No skills added yet.</p>
                )}
              </div>

              <div className="profile-add-skill">
                <input
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addSkill();
                    }
                  }}
                  placeholder="Type a skill, e.g. React"
                />
                <button type="button" onClick={addSkill}>
                  <Plus size={17} /> Add Skill
                </button>
              </div>
            </section>
          </div>

          <aside className="profile-side-column">
            <section className="profile-card profile-section">
              <div className="profile-section-heading">
                <div>
                  <h3>Professional Rate</h3>
                  <p>Set your expected hourly rate.</p>
                </div>
                <DollarSign size={21} />
              </div>

              <label className="profile-field">
                <span>Hourly Rate (USD)</span>
                <div className="profile-rate-input">
                  <span>$</span>
                  <input
                    type="number"
                    name="hourlyRate"
                    min="0"
                    value={form.hourlyRate}
                    onChange={handleChange}
                    placeholder="25"
                  />
                  <small>/ hour</small>
                </div>
              </label>
            </section>

            <section className="profile-card profile-tip-card">
              <div className="profile-tip-icon"><CheckCircle2 size={22} /></div>
              <h3>Build a strong profile</h3>
              <p>Complete your information, add relevant skills, and write a clear bio to help clients understand your expertise.</p>
            </section>
          </aside>
        </div>

        <div className="profile-form-footer">
          {saved && (
            <span className="profile-saved-message">
              <CheckCircle2 size={17} /> Changes saved successfully
            </span>
          )}

          <button className="profile-save-button" type="submit">
            <Save size={17} /> Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
