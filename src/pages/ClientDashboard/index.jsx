import { useMemo, useState } from 'react';
import {
  BriefcaseBusiness, Users, Wallet, Plus, Search,
  MoreHorizontal, Eye, Edit3, Trash2, Clock,
  CheckCircle2, CircleDot, X, ArrowUpRight,
  CalendarDays, FileText, TrendingUp
} from 'lucide-react';
import './index.css';

const initialProjects = [
  {
    id: 1,
    title: 'E-commerce Website Development',
    category: 'Web Development',
    budget: '$800 - $1,200',
    status: 'In Progress',
    proposals: 12,
    deadline: 'Dec 15, 2026',
    description: 'Build a modern e-commerce website with React and a responsive design.',
  },
  {
    id: 2,
    title: 'Mobile App UI/UX Design',
    category: 'UI/UX Design',
    budget: '$400 - $700',
    status: 'Open',
    proposals: 8,
    deadline: 'Dec 22, 2026',
    description: 'Design a clean and intuitive mobile application experience.',
  },
  {
    id: 3,
    title: 'Company Landing Page',
    category: 'Web Development',
    budget: '$250 - $400',
    status: 'Completed',
    proposals: 15,
    deadline: 'Nov 10, 2026',
    description: 'Create a responsive landing page for a digital agency.',
  },
  {
    id: 4,
    title: 'Social Media Branding',
    category: 'Graphic Design',
    budget: '$150 - $300',
    status: 'Open',
    proposals: 6,
    deadline: 'Dec 30, 2026',
    description: 'Create a brand identity and social media templates.',
  },
];

const initialActivities = [
  { id: 1, title: 'New proposal received', detail: 'E-commerce Website Development', time: '20 minutes ago', type: 'proposal' },
  { id: 2, title: 'Project completed', detail: 'Company Landing Page', time: 'Yesterday', type: 'completed' },
  { id: 3, title: 'Project published', detail: 'Social Media Branding', time: '2 days ago', type: 'published' },
];

const emptyForm = {
  title: '',
  category: 'Web Development',
  budget: '',
  deadline: '',
  description: '',
};

export default function ClientDashboard() {
  const [projects, setProjects] = useState(initialProjects);
  const [activities, setActivities] = useState(initialActivities);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [toast, setToast] = useState('');
  const [menuId, setMenuId] = useState(null);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(search.toLowerCase()) ||
        project.category.toLowerCase().includes(search.toLowerCase());

      const matchesFilter = filter === 'All' || project.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [projects, search, filter]);

  const activeCount = projects.filter((p) => p.status === 'In Progress').length;
  const openCount = projects.filter((p) => p.status === 'Open').length;
  const totalProposals = projects.reduce((sum, p) => sum + p.proposals, 0);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(window.clientDashboardToast);
    window.clientDashboardToast = window.setTimeout(() => setToast(''), 2600);
  };

  const publishProject = (event) => {
    event.preventDefault();

    const newProject = {
      ...form,
      id: Date.now(),
      status: 'Open',
      proposals: 0,
    };

    setProjects((current) => [newProject, ...current]);
    setActivities((current) => [
      {
        id: Date.now(),
        title: 'Project published',
        detail: form.title,
        time: 'Just now',
        type: 'published',
      },
      ...current,
    ]);

    setForm(emptyForm);
    setShowModal(false);
    setFilter('All');
    setSearch('');
    notify('Your project has been published!');
  };

  const deleteProject = (id) => {
    const project = projects.find((p) => p.id === id);
    if (!project) return;

    if (!window.confirm(`Delete "${project.title}"?`)) return;

    setProjects((current) => current.filter((p) => p.id !== id));
    setMenuId(null);
    notify('Project deleted.');
  };

  const statusClass = (status) => {
    if (status === 'Open') return 'open';
    if (status === 'In Progress') return 'progress';
    return 'completed';
  };

  return (
    <section className="client-dashboard">
      <div className="client-welcome">
        <div>
          <span className="client-eyebrow">CLIENT WORKSPACE</span>
          <h1>Welcome back, Mohamed! 👋</h1>
          <p>Manage your projects and find the right talent for your work.</p>
        </div>
        <button className="client-primary-button" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Post a New Project
        </button>
      </div>

      <div className="client-stats-grid">
        <div className="client-stat-card">
          <div className="client-stat-icon purple"><BriefcaseBusiness size={21} /></div>
          <div className="client-stat-label">Total Projects</div>
          <div className="client-stat-bottom">
            <strong>{projects.length}</strong>
            <span><TrendingUp size={13} /> All time</span>
          </div>
        </div>

        <div className="client-stat-card">
          <div className="client-stat-icon blue"><CircleDot size={21} /></div>
          <div className="client-stat-label">Open Projects</div>
          <div className="client-stat-bottom">
            <strong>{openCount}</strong>
            <span>Accepting proposals</span>
          </div>
        </div>

        <div className="client-stat-card">
          <div className="client-stat-icon orange"><Users size={21} /></div>
          <div className="client-stat-label">Total Proposals</div>
          <div className="client-stat-bottom">
            <strong>{totalProposals}</strong>
            <span>From freelancers</span>
          </div>
        </div>

        <div className="client-stat-card">
          <div className="client-stat-icon green"><CheckCircle2 size={21} /></div>
          <div className="client-stat-label">In Progress</div>
          <div className="client-stat-bottom">
            <strong>{activeCount}</strong>
            <span>Active projects</span>
          </div>
        </div>
      </div>

      <div className="client-dashboard-grid">
        <div className="client-projects-card">
          <div className="client-section-header">
            <div>
              <h2>My Projects</h2>
              <p>Track and manage your posted projects.</p>
            </div>
            <button className="client-text-button" onClick={() => setFilter('All')}>
              View all <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="client-project-toolbar">
            <div className="client-search">
              <Search size={17} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects..."
              />
            </div>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="All">All Status</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="client-project-list">
            {filteredProjects.map((project) => (
              <div className="client-project-item" key={project.id}>
                <div className="client-project-main">
                  <div className="client-project-icon">
                    <BriefcaseBusiness size={19} />
                  </div>
                  <div className="client-project-info">
                    <h3>{project.title}</h3>
                    <span>{project.category}</span>
                  </div>
                  <div className="client-project-menu-wrap">
                    <button
                      className="client-more-button"
                      onClick={() => setMenuId(menuId === project.id ? null : project.id)}
                      aria-label="Project options"
                    >
                      <MoreHorizontal size={19} />
                    </button>
                    {menuId === project.id && (
                      <div className="client-project-menu">
                        <button onClick={() => { setSelectedProject(project); setMenuId(null); }}>
                          <Eye size={14} /> View details
                        </button>
                        <button onClick={() => deleteProject(project.id)} className="delete">
                          <Trash2 size={14} /> Delete project
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="client-project-meta">
                  <span className={`client-status ${statusClass(project.status)}`}>
                    {project.status}
                  </span>
                  <span><Users size={14} /> {project.proposals} Proposals</span>
                  <span><Wallet size={14} /> {project.budget}</span>
                  <span><CalendarDays size={14} /> {project.deadline}</span>
                </div>

                <div className="client-project-footer">
                  <button onClick={() => setSelectedProject(project)}>
                    <Eye size={14} /> View Project
                  </button>
                  <span>{project.status === 'Completed' ? 'Finished' : 'Project details'}</span>
                </div>
              </div>
            ))}

            {filteredProjects.length === 0 && (
              <div className="client-empty">
                <BriefcaseBusiness size={30} />
                <strong>No projects found</strong>
                <p>Try another search or change the selected status.</p>
              </div>
            )}
          </div>
        </div>

        <aside className="client-side-column">
          <div className="client-activity-card">
            <div className="client-section-header">
              <div>
                <h2>Recent Activity</h2>
                <p>Your latest project updates.</p>
              </div>
            </div>

            <div className="client-activity-list">
              {activities.map((activity) => (
                <div className="client-activity-item" key={activity.id}>
                  <div className={`client-activity-icon ${activity.type}`}>
                    {activity.type === 'proposal' && <FileText size={16} />}
                    {activity.type === 'completed' && <CheckCircle2 size={16} />}
                    {activity.type === 'published' && <Plus size={16} />}
                  </div>
                  <div>
                    <strong>{activity.title}</strong>
                    <p>{activity.detail}</p>
                    <span><Clock size={12} /> {activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="client-talent-card">
            <div className="client-talent-icon"><Users size={22} /></div>
            <h3>Find the right talent</h3>
            <p>Discover skilled freelancers who can bring your ideas to life.</p>
            <button onClick={() => notify('Freelancer discovery will be available soon!')}>
              Explore Freelancers <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="client-help-card">
            <div><Wallet size={18} /><strong>Need help?</strong></div>
            <p>Our team is here to help you get the most out of SkillLink.</p>
            <button onClick={() => notify('Support center coming soon!')}>Contact Support</button>
          </div>
        </aside>
      </div>

      {showModal && (
        <div className="client-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="client-modal" onClick={(e) => e.stopPropagation()}>
            <div className="client-modal-heading">
              <div>
                <h2>Post a New Project</h2>
                <p>Tell freelancers what you need help with.</p>
              </div>
              <button onClick={() => setShowModal(false)} aria-label="Close modal"><X size={20} /></button>
            </div>

            <form onSubmit={publishProject}>
              <label>
                Project Title
                <input
                  required
                  minLength={5}
                  placeholder="e.g. Build a React website"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </label>

              <div className="client-modal-row">
                <label>
                  Category
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    <option>Web Development</option>
                    <option>UI/UX Design</option>
                    <option>Graphic Design</option>
                    <option>Mobile Development</option>
                    <option>Writing & Translation</option>
                    <option>Digital Marketing</option>
                  </select>
                </label>

                <label>
                  Budget
                  <input
                    required
                    placeholder="e.g. $300 - $500"
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  />
                </label>
              </div>

              <label>
                Deadline
                <input
                  required
                  type="date"
                  min="2026-11-18"
                  value={form.deadline}
                  onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                />
              </label>

              <label>
                Project Description
                <textarea
                  required
                  minLength={15}
                  rows={4}
                  placeholder="Describe your project and what you expect..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </label>

              <div className="client-modal-actions">
                <button type="button" className="client-cancel-button" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="client-primary-button">
                  <Plus size={16} /> Publish Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedProject && (
        <div className="client-modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="client-modal client-details-modal" onClick={(e) => e.stopPropagation()}>
            <div className="client-modal-heading">
              <div>
                <span className={`client-status ${statusClass(selectedProject.status)}`}>
                  {selectedProject.status}
                </span>
                <h2>{selectedProject.title}</h2>
                <p>{selectedProject.category}</p>
              </div>
              <button onClick={() => setSelectedProject(null)} aria-label="Close modal"><X size={20} /></button>
            </div>
            <div className="client-detail-stats">
              <div><span>Budget</span><strong>{selectedProject.budget}</strong></div>
              <div><span>Proposals</span><strong>{selectedProject.proposals}</strong></div>
              <div><span>Deadline</span><strong>{selectedProject.deadline}</strong></div>
            </div>
            <h3>Project Description</h3>
            <p className="client-detail-description">{selectedProject.description}</p>
            <button className="client-primary-button client-detail-close" onClick={() => setSelectedProject(null)}>
              Close
            </button>
          </div>
        </div>
      )}

      {toast && <div className="client-toast"><CheckCircle2 size={17} /> {toast}</div>}
    </section>
  );
}
