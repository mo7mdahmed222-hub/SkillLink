import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import {
  initialUser,
  initialJobs,
  initialApplications,
  initialSavedJobs,
  initialActivities,
  initialNotifications,
  initialTokenTransactions,
} from '../data/mockData';

const StoreContext = createContext(null);

const STORAGE_KEY = 'skilllink_app_state';

function createInitialState() {
  return {
    user: initialUser,
    jobs: initialJobs,
    applications: initialApplications,
    savedJobs: initialSavedJobs,
    activities: initialActivities,
    notifications: initialNotifications,
    transactions: initialTokenTransactions,
  };
}

function loadState() {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY);

    if (savedState) {
      return {
        ...createInitialState(),
        ...JSON.parse(savedState),
      };
    }
  } catch (error) {
    console.error('Could not load SkillLink data:', error);
  }

  return createInitialState();
}

export function StoreProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Could not save SkillLink data:', error);
    }
  }, [state]);

  function addActivity(title, description, type = 'general') {
    const activity = {
      id: `activity-${Date.now()}`,
      type,
      title,
      description,
      date: new Date().toLocaleString(),
    };

    setState((previous) => ({
      ...previous,
      activities: [activity, ...previous.activities],
    }));
  }

  function addNotification(title, message) {
    const notification = {
      id: `notification-${Date.now()}`,
      title,
      message,
      read: false,
      date: 'Just now',
    };

    setState((previous) => ({
      ...previous,
      notifications: [notification, ...previous.notifications],
    }));
  }

  function applyToJob(jobId) {
    const job = state.jobs.find((item) => item.id === jobId);

    if (!job) {
      return { success: false, message: 'Job not found.' };
    }

    const alreadyApplied = state.applications.some(
      (application) => application.jobId === jobId
    );

    if (alreadyApplied) {
      return {
        success: false,
        message: 'You have already applied to this job.',
      };
    }

    if (state.user.tokens < job.tokensRequired) {
      return {
        success: false,
        message: 'Not enough tokens. Visit the Token Store.',
      };
    }

    const application = {
      id: `app-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      status: 'Under Review',
      appliedAt: new Date().toISOString().split('T')[0],
    };

    const transaction = {
      id: `transaction-${Date.now()}`,
      type: 'spent',
      description: `Application: ${job.title}`,
      amount: -job.tokensRequired,
      date: new Date().toISOString().split('T')[0],
    };

    const activity = {
      id: `activity-${Date.now()}`,
      type: 'application',
      title: 'Application submitted',
      description: `You applied for ${job.title} at ${job.company}.`,
      date: 'Just now',
    };

    const notification = {
      id: `notification-${Date.now()}`,
      title: 'Application submitted',
      message: `Your application for ${job.title} was submitted successfully.`,
      read: false,
      date: 'Just now',
    };

    setState((previous) => ({
      ...previous,
      user: {
        ...previous.user,
        tokens: previous.user.tokens - job.tokensRequired,
      },
      applications: [application, ...previous.applications],
      transactions: [transaction, ...previous.transactions],
      activities: [activity, ...previous.activities],
      notifications: [notification, ...previous.notifications],
    }));

    return {
      success: true,
      message: 'Your application was submitted successfully!',
    };
  }

  function toggleSavedJob(jobId) {
    const isSaved = state.savedJobs.includes(jobId);

    setState((previous) => ({
      ...previous,
      savedJobs: isSaved
        ? previous.savedJobs.filter((id) => id !== jobId)
        : [jobId, ...previous.savedJobs],
    }));

    const job = state.jobs.find((item) => item.id === jobId);

    addActivity(
      isSaved ? 'Job removed from saved jobs' : 'Job saved',
      job ? job.title : 'Job',
      'saved'
    );

    return !isSaved;
  }

  function addTokens(amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
      return {
        success: false,
        message: 'Invalid token amount.',
      };
    }

    const transaction = {
      id: `transaction-${Date.now()}`,
      type: 'purchase',
      description: 'Demo token purchase',
      amount,
      date: new Date().toISOString().split('T')[0],
    };

    setState((previous) => ({
      ...previous,
      user: {
        ...previous.user,
        tokens: previous.user.tokens + amount,
      },
      transactions: [transaction, ...previous.transactions],
      activities: [
        {
          id: `activity-${Date.now()}`,
          type: 'tokens',
          title: 'Tokens added',
          description: `${amount} demo tokens were added to your wallet.`,
          date: 'Just now',
        },
        ...previous.activities,
      ],
    }));

    return {
      success: true,
      message: `${amount} demo tokens added successfully.`,
    };
  }

  function updateProfile(updatedData) {
    setState((previous) => ({
      ...previous,
      user: {
        ...previous.user,
        ...updatedData,
      },
    }));

    addActivity(
      'Profile updated',
      'Your profile information has been updated.',
      'profile'
    );
  }

  function updateApplicationStatus(applicationId, status) {
    setState((previous) => ({
      ...previous,
      applications: previous.applications.map((application) =>
        application.id === applicationId
          ? { ...application, status }
          : application
      ),
    }));
  }

  function markNotificationRead(notificationId) {
    setState((previous) => ({
      ...previous,
      notifications: previous.notifications.map((notification) =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      ),
    }));
  }

  function markAllNotificationsRead() {
    setState((previous) => ({
      ...previous,
      notifications: previous.notifications.map((notification) => ({
        ...notification,
        read: true,
      })),
    }));
  }

  function resetDemoData() {
    setState(createInitialState());
  }

  const unreadNotifications = state.notifications.filter(
    (notification) => !notification.read
  ).length;

  const value = {
    ...state,
    unreadNotifications,
    applyToJob,
    toggleSavedJob,
    addTokens,
    updateProfile,
    updateApplicationStatus,
    addActivity,
    addNotification,
    markNotificationRead,
    markAllNotificationsRead,
    resetDemoData,
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error('useStore must be used inside StoreProvider.');
  }

  return context;
}
