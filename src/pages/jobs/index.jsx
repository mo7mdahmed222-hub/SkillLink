import { useMemo, useState } from 'react';
import {
  Search, SlidersHorizontal, MapPin, Clock, Briefcase,
  Bookmark, BookmarkCheck, Coins, X, Send, CheckCircle2,
  ChevronDown, CalendarDays, Users
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import './index.css';

const categories = [
  'All Categories',
  'Web Development',
  'UI/UX Design',
];

const jobTypes = ['All Types', 'Remote', 'Hybrid'];

export default function Jobs() {
  const {
    jobs = [],
    user,
    savedJobs = [],
    applications = [],
    applyToJob,
    toggleSavedJob,
  } = useStore();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All Categories');
  const [jobType, setJobType] = useState('All Types');
  const [sort, setSort] = useState('latest');
  const [selectedJob, setSelectedJob] = useState(null);
  const [toast, setToast] = useState('');

  const filteredJobs = useMemo(() => {
    let result = [...jobs];

    // Search by title, company, description or skills
    if (search.trim()) {
      const term = search.trim().toLowerCase();

      result = result.filter((job) => {
        const searchableText = [
          job.title,
          job.company,
          job.description,
          ...(job.skills || []),
        ].join(' ').toLowerCase();

        return searchableText.includes(term);
      });
    }

    // Category filter
    if (category !== 'All Categories') {
      result = result.filter((job) => job.category === category);
    }

    // Job type filter: All Types means no type filtering
    if (jobType.trim().toLowerCase() !== 'all types') {
      result = result.filter(
        (job) => String(job.type || '').trim().toLowerCase() === jobType.trim().toLowerCase()
      );
    }

    // Convert relative posting labels into sortable age values
    const getPostedAge = (postedAt) => {
      const value = String(postedAt || '').toLowerCase();

      const match = value.match(/(\d+)\s*(minutes?|hours?|days?|weeks?|months?)/i);
      if (!match) return Number.MAX_SAFE_INTEGER;

      const amount = Number(match[1]);
      const unit = match[2].toLowerCase().replace(/s$/, '');

      const multipliers = {
        minute: 1,
        hour: 60,
        day: 1440,
        week: 10080,
        month: 43200,
      };

      return amount * (multipliers[unit] || 1);
    };

    const getBudgetNumber = (budget) => {
      const numbers = String(budget || '').match(/[0-9,]+/g);
      if (!numbers) return 0;

      const values = numbers.map((value) =>
        Number(value.replace(/,/g, ''))
      );

      return values.reduce((sum, value) => sum + value, 0) / values.length;
    };

    if (sort === 'latest') {
      result.sort(
        (a, b) => getPostedAge(a.postedAt) - getPostedAge(b.postedAt)
      );
    } else if (sort === 'budget-high') {
      result.sort(
        (a, b) => getBudgetNumber(b.budget) - getBudgetNumber(a.budget)
      );
    } else if (sort === 'budget-low') {
      result.sort(
        (a, b) => getBudgetNumber(a.budget) - getBudgetNumber(b.budget)
      );
    }

    return result;
  }, [jobs, search, category, jobType, sort]);

  const isApplied = (jobId) =>
    applications.some((application) => application.jobId === jobId);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => setToast(''), 2800);
  };

  const handleApply = (job) => {
    if (isApplied(job.id)) {
      showToast('You have already applied for this job.');
      return;
    }

    const result = applyToJob(job.id);

    if (result === false) {
      showToast('Unable to apply. Please check your token balance.');
      return;
    }

    showToast('Your application has been submitted!');
    setSelectedJob(null);
  };

  const handleSave = (job) => {
    toggleSavedJob(job.id);
    showToast(
      savedJobs.includes(job.id)
        ? 'Job removed from saved jobs.'
        : 'Job saved successfully.'
    );
  };

  const getBudget = (budget) => {
    if (typeof budget === 'number') return `$${budget.toLocaleString()}`;
    return budget || 'Negotiable';
  };

  return (
    <div className="jobs-page">
      <div className="jobs-page-heading">
        <div>
          <span className="jobs-eyebrow">FIND YOUR NEXT OPPORTUNITY</span>
          <h1>Browse Jobs</h1>
          <p>Discover projects that match your skills and career goals.</p>
        </div>

        <div className="jobs-token-pill">
          <Coins size={18} />
          <span>{user?.tokens ?? 0} Tokens Available</span>
        </div>
      </div>

      <section className="jobs-search-panel">
        <div className="jobs-search-input">
          <Search size={19} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by job title, company or skill..."
          />
          {search && (
            <button onClick={() => setSearch('')} aria-label="Clear search">
              <X size={17} />
            </button>
          )}
        </div>

        <div className="jobs-filter-row">
          <label className="jobs-select-wrap">
            <SlidersHorizontal size={16} />
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <ChevronDown size={15} />
          </label>

          <label className="jobs-select-wrap">
            <Briefcase size={16} />
            <select value={jobType} onChange={(e) => setJobType(e.target.value)}>
              {jobTypes.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <ChevronDown size={15} />
          </label>

          <label className="jobs-select-wrap jobs-sort-wrap">
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="latest">Most Recent</option>
              <option value="budget-high">Highest Budget</option>
              <option value="budget-low">Lowest Budget</option>
            </select>
            <ChevronDown size={15} />
          </label>
        </div>
      </section>

      <div className="jobs-results-heading">
        <div>
          <h2>Available Jobs</h2>
          <p>{filteredJobs.length} opportunities found</p>
        </div>
        <span className="jobs-results-count">{filteredJobs.length} Jobs</span>
      </div>

      <div className="jobs-list">
        {filteredJobs.map((job) => {
          const saved = savedJobs.includes(job.id);
          const applied = isApplied(job.id);

          return (
            <article className="job-card" key={job.id}>
              <div className="job-card-top">
                <div className="job-company-avatar">
                  {(job.company || 'C').slice(0, 1).toUpperCase()}
                </div>

                <div className="job-main-info">
                  <h3>{job.title}</h3>
                  <p>{job.company}</p>
                </div>

                <button
                  className={`job-bookmark-btn ${saved ? 'is-saved' : ''}`}
                  onClick={() => handleSave(job)}
                  aria-label={saved ? 'Remove saved job' : 'Save job'}
                  title={saved ? 'Remove saved job' : 'Save job'}
                >
                  {saved ? <BookmarkCheck size={19} /> : <Bookmark size={19} />}
                </button>
              </div>

              <div className="job-tags">
                <span>{job.category}</span>
                <span>{job.type}</span>
                {job.experience && <span>{job.experience}</span>}
              </div>

              <p className="job-description">
                {job.description}
              </p>

              <div className="job-skills">
                {(job.skills || []).slice(0, 5).map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              <div className="job-card-footer">
                <div className="job-meta">
                  <span><Coins size={15} /> {getBudget(job.budget)}</span>
                  <span><Clock size={15} /> {job.postedAt || 'Recently posted'}</span>
                  {job.applicants !== undefined && (
                    <span><Users size={15} /> {job.applicants} applicants</span>
                  )}
                </div>

                <div className="job-card-actions">
                  <button
                    className="job-details-btn"
                    onClick={() => setSelectedJob(job)}
                  >
                    View Details
                  </button>

                  <button
                    className={`job-apply-btn ${applied ? 'already-applied' : ''}`}
                    onClick={() => handleApply(job)}
                    disabled={applied}
                  >
                    {applied ? (
                      <><CheckCircle2 size={15} /> Applied</>
                    ) : (
                      <><Send size={15} /> Apply Now</>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}

        {filteredJobs.length === 0 && (
          <div className="jobs-empty-state">
            <div><Search size={27} /></div>
            <h3>No jobs found</h3>
            <p>Try changing your search or filters to find more opportunities.</p>
            <button
              onClick={() => {
                setSearch('');
                setCategory('All Categories');
                setJobType('All Types');
                setSort('latest');
              }}
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {selectedJob && (
        <div className="job-modal-overlay" onClick={() => setSelectedJob(null)}>
          <div className="job-details-modal" onClick={(e) => e.stopPropagation()}>
            <div className="job-modal-header">
              <div>
                <span className="jobs-eyebrow">JOB DETAILS</span>
                <h2>{selectedJob.title}</h2>
                <p>{selectedJob.company}</p>
              </div>
              <button onClick={() => setSelectedJob(null)} aria-label="Close">
                <X size={21} />
              </button>
            </div>

            <div className="job-modal-body">
              <div className="job-modal-stats">
                <div>
                  <Coins size={18} />
                  <span>Budget</span>
                  <strong>{getBudget(selectedJob.budget)}</strong>
                </div>
                <div>
                  <Briefcase size={18} />
                  <span>Job Type</span>
                  <strong>{selectedJob.type}</strong>
                </div>
                <div>
                  <CalendarDays size={18} />
                  <span>Posted</span>
                  <strong>{selectedJob.postedAt || 'Recently'}</strong>
                </div>
              </div>

              <h3>Project Description</h3>
              <p className="job-modal-description">
                {selectedJob.description}
              </p>

              <h3>Required Skills</h3>
              <div className="job-skills job-modal-skills">
                {(selectedJob.skills || []).map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              {selectedJob.experience && (
                <>
                  <h3>Experience Level</h3>
                  <p className="job-modal-description">{selectedJob.experience}</p>
                </>
              )}
            </div>

            <div className="job-modal-footer">
              <button
                className="job-details-btn"
                onClick={() => handleSave(selectedJob)}
              >
                {savedJobs.includes(selectedJob.id) ? (
                  <><BookmarkCheck size={16} /> Saved</>
                ) : (
                  <><Bookmark size={16} /> Save Job</>
                )}
              </button>

              <button
                className="job-apply-btn"
                onClick={() => handleApply(selectedJob)}
                disabled={isApplied(selectedJob.id)}
              >
                {isApplied(selectedJob.id) ? 'Already Applied' : 'Apply for this Job'}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="jobs-toast">
          <CheckCircle2 size={18} />
          {toast}
        </div>
      )}
    </div>
  );
}
