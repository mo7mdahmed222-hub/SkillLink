import { useMemo, useState } from 'react';
import {
  Coins, ArrowDownLeft, ArrowUpRight, Gift,
  Briefcase, Clock, Plus, Wallet, History
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import './index.css';

export default function Tokens() {
  const { user, tokenTransactions = [], addTokens } = useStore();
  const [toast, setToast] = useState('');

  const balance = user?.tokens ?? 0;

  const transactions = useMemo(() => {
    return [...tokenTransactions].sort((a, b) => {
      const dateA = new Date(a.createdAt || a.date || 0).getTime();
      const dateB = new Date(b.createdAt || b.date || 0).getTime();
      return dateB - dateA;
    });
  }, [tokenTransactions]);

  const earned = transactions.reduce((sum, item) => {
    const amount = Number(item.amount) || 0;
    return amount > 0 ? sum + amount : sum;
  }, 0);

  const spent = transactions.reduce((sum, item) => {
    const amount = Number(item.amount) || 0;
    return amount < 0 ? sum + Math.abs(amount) : sum;
  }, 0);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => setToast(''), 2800);
  };

  const handleAddTokens = () => {
    if (typeof addTokens !== 'function') {
      showToast('Token top-up is not available.');
      return;
    }

    addTokens(50);
    showToast('50 demo tokens added to your wallet!');
  };

  const getTransactionIcon = (item) => {
    const amount = Number(item.amount) || 0;
    if (amount > 0) return <ArrowDownLeft size={19} />;
    return <ArrowUpRight size={19} />;
  };

  const getTransactionTitle = (item) => {
    return item.description || item.title || item.reason ||
      (Number(item.amount) > 0 ? 'Tokens received' : 'Tokens spent');
  };

  const getTransactionDate = (item) => {
    const value = item.createdAt || item.date;
    if (!value) return 'Date not available';

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);

    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="tokens-page">
      <div className="tokens-heading">
        <div>
          <span className="tokens-eyebrow">YOUR DIGITAL WALLET</span>
          <h1>Token Wallet</h1>
          <p>Manage your tokens and keep track of your activity.</p>
        </div>
        <div className="tokens-heading-icon"><Wallet size={25} /></div>
      </div>

      <section className="tokens-balance-card">
        <div className="tokens-balance-content">
          <span>AVAILABLE BALANCE</span>
          <div className="tokens-balance-number">
            <Coins size={32} />
            <strong>{balance.toLocaleString()}</strong>
          </div>
          <p>Your tokens help you apply for freelance opportunities.</p>
          <button onClick={handleAddTokens}>
            <Plus size={18} /> Add 50 Demo Tokens
          </button>
          <small>Demo feature — payments will be connected later.</small>
        </div>
        <div className="tokens-balance-decoration">
          <div className="tokens-coin-large"><Coins size={76} /></div>
          <div className="tokens-coin-small"><Coins size={34} /></div>
        </div>
      </section>

      <section className="tokens-stats-grid">
        <article className="tokens-stat-card">
          <div className="tokens-stat-icon earned"><ArrowDownLeft size={20} /></div>
          <div>
            <span>Total Earned</span>
            <strong>+{earned.toLocaleString()}</strong>
            <small>Tokens received</small>
          </div>
        </article>

        <article className="tokens-stat-card">
          <div className="tokens-stat-icon spent"><ArrowUpRight size={20} /></div>
          <div>
            <span>Total Spent</span>
            <strong>-{spent.toLocaleString()}</strong>
            <small>Tokens used</small>
          </div>
        </article>

        <article className="tokens-stat-card">
          <div className="tokens-stat-icon current"><Coins size={20} /></div>
          <div>
            <span>Current Balance</span>
            <strong>{balance.toLocaleString()}</strong>
            <small>Available tokens</small>
          </div>
        </article>
      </section>

      <section className="tokens-history-section">
        <div className="tokens-history-heading">
          <div>
            <h2><History size={20} /> Transaction History</h2>
            <p>All your token activity in one place.</p>
          </div>
          <span>{transactions.length} transactions</span>
        </div>

        {transactions.length > 0 ? (
          <div className="tokens-transactions">
            {transactions.map((item, index) => {
              const amount = Number(item.amount) || 0;
              const positive = amount > 0;

              return (
                <article
                  className="tokens-transaction"
                  key={item.id || `${item.createdAt || item.date}-${index}`}
                >
                  <div className={`tokens-transaction-icon ${positive ? 'positive' : 'negative'}`}>
                    {getTransactionIcon(item)}
                  </div>

                  <div className="tokens-transaction-info">
                    <strong>{getTransactionTitle(item)}</strong>
                    <span><Clock size={13} /> {getTransactionDate(item)}</span>
                  </div>

                  <div className={`tokens-transaction-amount ${positive ? 'positive' : 'negative'}`}>
                    {positive ? '+' : ''}{amount.toLocaleString()} Tokens
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="tokens-empty">
            <div><History size={30} /></div>
            <h3>No transactions yet</h3>
            <p>Your token transactions will appear here.</p>
          </div>
        )}
      </section>

      <section className="tokens-info-card">
        <div className="tokens-info-icon"><Gift size={22} /></div>
        <div>
          <h3>How do tokens work?</h3>
          <p>
            Tokens are used to submit applications for freelance jobs.
            Each opportunity has its own token cost, which is deducted
            from your balance when you apply.
          </p>
        </div>
      </section>

      {toast && <div className="tokens-toast">{toast}</div>}
    </div>
  );
}
