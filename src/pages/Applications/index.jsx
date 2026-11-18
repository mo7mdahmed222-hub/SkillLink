import { useMemo, useState } from 'react';
import {
  Search, Briefcase, Clock, CheckCircle2, XCircle,
  Eye, X, CalendarDays, Building2, Coins, Filter,
  FileText, AlertCircle
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import './index.css';

const statusOptions = [
  'All Status',
  'Pending',
  'Under Review',
  'Interview',
  'Accepted',
  'Rejected',
];

const statusClass = {
  Pending: 'pending',
  'Under Review': 'review',
  Interview: 'interview',
  Accepted: 'accepted',
  Rejected: 'rejected',
};

export default function Applications() {
  const {
    applications = [],
    jobs = [],
    updateApplicationStatus,
  } = useStore();

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All Status');
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [toast, setToast] = useState('');

  const enrichedApplications = useMemo(() => {
    return applications.map((application) => {
      const job = jobs.find((item) => item.id === application.jobId);

      return {
        ...application,
        company: application.company || job?.company || 'Company',
        jobTitle: application.jobTitle || job?.title || 'Job Application',
        budget: application.budget || job?.budget || 'Not specified',
        type: application.type || job?.type || 'Not specified',
        category: application.category || job?.category || 'General',
        description: application.description || job?.description || '',
        skills: application.skills || job?.skills || [],
        tokensRequired: application.tokensRequired || job?.tokensRequired || 0,
      };
    });
  }, [applications, jobs]);

  const filteredApplications = useMemo(() => {
    let result = [...enrichedApplications];

    if (search.trim()) {
      const term = search.trim().toLowerCase();

      result = result.filter((application) =>
        [
          application.jobTitle,
          application.company,
          application.status,
          application.category,
        ]
          .join(' ')
          .toLowerCase()
          .includes(term)
      );
    }

    if (status !== 'All Status') {
      result = result.filter(
        (application) =>
          String(application.status || '').toLowerCase() === status.toLowerCase()
      );
    }

    return result.sort((a, b) => {
      return String(b.appliedAt || '').localeCompare(String(a.appliedAt || ''));
    });
  }, [enrichedApplications, search, status]);

  const countStatus = (value) => {
    if (value === 'All') return applications.length;

    return applications.filter(
      (application) =>
        String(application.status || '').toLowerCase() === value.toLowerCase()
    ).length;
  };

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => setToast(''), 2800);
  };

  const handleCancel = (application) => {
    if (!updateApplicationStatus) {
      showToast('Application updates are not available yet.');
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to cancel your application for ${application.jobTitle}?`
    );

    if (!confirmed) return;

    updateApplicationStatus(application.id, 'Rejected');
    setSelectedApplication(null);
    showToast('Application status updated.');
  };

  const getDate = (date) => {
    if (!date) return 'Date not available';

    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) return date;

    return parsed.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="applications-page">
      <div className="applications-heading">
        <div>
          <span className="applications-eyebrow">YOUR CAREER JOURNEY</span>
          <h1>My Applications</h1>
          <p>Track your job applications and follow their progress.</p>
        </div>

        <div className="applications-total-badge">
          <FileText size={18} />
          <span>{applications.length} Total Applications</span>
        </div>
      </div>

      <div className="applications-stats">
        <div className="application-stat-card">
          <div className="application-stat-icon total">
            <Briefcase size={20} />
          </div>
          <div>
            <span>Total Applications</span>
            <strong>{countStatus('All')}</strong>
          </div>
        </div>

        <div className="application-stat-card">
          <div className="application-stat-icon pending">
            <Clock size={20} />
          </div>
          <div>
            <span>Pending</span>
            <strong>{countStatus('Pending')}</strong>
          </div>
        </div>

        <div className="application-stat-card">
          <div className="application-stat-icon review">
            <Eye size={20} />
          </div>
          <div>
            <span>Under Review</span>
            <strong>{countStatus('Under Review')}</strong>
          </div>
        </div>

        <div className="application-stat-card">
          <div className="application-stat-icon accepted">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <span>Accepted</span>
            <strong>{countStatus('Accepted')}</strong>
          </div>
        </div>
      </div>

      <section className="applications-content">
        <div className="applications-content-heading">
          <div>
            <h2>Application History</h2>
            <p>View and manage all your submitted applications.</p>
          </div>
          <span>{filteredApplications.length} Results</span>
        </div>

        <div className="applications-filters">
          <div className="applications-search">
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by job title or company..."
            />
            {search && (
              <button onClick={() => setSearch('')} aria-label="Clear search">
                <X size={16} />
              </button>
            )}
          </div>

          <label className="applications-status-filter">
            <Filter size={16} />
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              {statusOptions.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="applications-list">
          {filteredApplications.map((application) => {
            const className = statusClass[application.status] || 'pending';

            return (
              <article className="application-card" key={application.id}>
                <div className="application-card-main">
                  <div className="application-company-avatar">
                    {(application.company || 'C').slice(0, 1).toUpperCase()}
                  </div>

                  <div className="application-job-info">
                    <h3>{application.jobTitle}</h3>
                    <p>
                      <Building2 size={14} />
                      {application.company}
                    </p>

                    <div className="application-meta">
                      <span><CalendarDays size={14} /> Applied {getDate(application.appliedAt)}</span>
                      <span><Briefcase size={14} /> {application.category}</span>
                    </div>
                  </div>

                  <div className={`application-status ${className}`}>
                    <span></span>
                    {application.status || 'Pending'}
                  </div>
                </div>

                <div className="application-card-footer">
                  <div className="application-budget">
                    <Coins size={15} />
                    <span>{application.budget}</span>
                  </div>

                  <button
                    className="application-view-button"
                    onClick={() => setSelectedApplication(application)}
                  >
                    <Eye size={16} />
                    View Details
                  </button>
                </div>
              </article>
            );
          })}

          {filteredApplications.length === 0 && (
            <div className="applications-empty">
              <div><FileText size={28} /></div>
              <h3>No applications found</h3>
              <p>
                {applications.length === 0
                  ? 'You have not applied to any jobs yet. Explore available jobs to get started.'
                  : 'Try changing your search or status filter.'}
              </p>
              <button
                onClick={() => {
                  setSearch('');
                  setStatus('All Status');
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {selectedApplication && (
        <div
          className="application-modal-overlay"
          onClick={() => setSelectedApplication(null)}
        >
          <div
            className="application-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="application-modal-header">
              <div>
                <span className="applications-eyebrow">APPLICATION DETAILS</span>
                <h2>{selectedApplication.jobTitle}</h2>
                <p>{selectedApplication.company}</p>
              </div>

              <button
                onClick={() => setSelectedApplication(null)}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="application-modal-body">
              <div className="application-modal-status">
                <span>Status</span>
                <div className={`application-status ${statusClass[selectedApplication.status] || 'pending'}`}>
                  <span></span>
                  {selectedApplication.status || 'Pending'}
                </div>
              </div>

              <div className="application-detail-grid">
                <div>
                  <span>Company</span>
                  <strong>{selectedApplication.company}</strong>
                </div>
                <div>
                  <span>Applied Date</span>
                  <strong>{getDate(selectedApplication.appliedAt)}</strong>
                </div>
                <div>
                  <span>Budget</span>
                  <strong>{selectedApplication.budget}</strong>
                </div>
                <div>
                  <span>Job Type</span>
                  <strong>{selectedApplication.type}</strong>
                </div>
              </div>

              {selectedApplication.description && (
                <>
                  <h3>Project Description</h3>
                  <p className="application-detail-description">
                    {selectedApplication.description}
                  </p>
                </>
              )}

              {selectedApplication.skills.length > 0 && (
                <>
                  <h3>Required Skills</h3>
                  <div className="application-detail-skills">
                    {selectedApplication.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="application-modal-footer">
              <button
                className="application-close-button"
                onClick={() => setSelectedApplication(null)}
              >
                Close
              </button>

              {!['Rejected', 'Accepted'].includes(selectedApplication.status) && (
                <button
                  className="application-cancel-button"
                  onClick={() => handleCancel(selectedApplication)}
                >
                  <XCircle size={16} />
                  Cancel Application
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="applications-toast">
          <CheckCircle2 size={18} />
          {toast}
        </div>
      )}
    </div>
  );
}
