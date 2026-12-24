import { AUTHOR, PROOF } from '../data/services';
import CaseStudy from './CaseStudy';
import './ResultsSection.css';

const ResultsSection = () => (
  <section id="proof" className="results-section">
    <div className="container">
      <div className="section-header"><span className="section-label">From the account I write for myself</span><h2 className="section-title">The same work<br />I do for clients.</h2><p className="playbook-section-description">I write from India and use my own account as the proof. Follower growth and one year of analytics come first, then the audience shift and a separate look at what X paid that month.</p></div>
      <article className="stats-dashboard playbook-own-analytics">
        <div className="dashboard-header"><div><p className="playbook-case-identity">My account · @{AUTHOR.handle}</p><h3 className="dashboard-title">0 to {AUTHOR.followers} followers.</h3><p className="playbook-case-period">{PROOF.impressionsFifteenMonths} impressions in 15 months · {AUTHOR.followersLive} followers on {AUTHOR.followersAsOf}</p></div></div>
        <dl className="dashboard-grid">
          <div className="dashboard-stat"><dt className="d-stat-label">Impressions</dt><dd className="d-stat-value">{PROOF.impressionsYear}</dd><dd className="d-stat-sub">1-year X Analytics</dd></div>
          <div className="dashboard-stat"><dt className="d-stat-label">Profile visits</dt><dd className="d-stat-value">{PROOF.profileVisitsYear}</dd><dd className="d-stat-sub">1-year X Analytics</dd></div>
          <div className="dashboard-stat"><dt className="d-stat-label">Bookmarks</dt><dd className="d-stat-value">{PROOF.bookmarksYear}</dd><dd className="d-stat-sub">1-year X Analytics</dd></div>
          <div className="dashboard-stat"><dt className="d-stat-label">Followers</dt><dd className="d-stat-value">{AUTHOR.followers}</dd><dd className="d-stat-sub">from 0</dd></div>
        </dl>
        <figure className="playbook-proof-shot">
          <a href={PROOF.analyticsImage} target="_blank" rel="noopener noreferrer">
            <img src={PROOF.analyticsImage} alt={PROOF.analyticsImageAlt} width={1211} height={1239} />
          </a>
          <figcaption>One-year X Analytics for @{AUTHOR.handle}: 25.5M impressions, 135.9K profile visits, and 91.8K bookmarks. <a href={PROOF.analyticsImage} target="_blank" rel="noopener noreferrer">Open full screenshot</a>.</figcaption>
        </figure>
      </article>
      <div className="playbook-proof-grid">
        <article className="playbook-proof-card"><span className="section-label">My audience, before and after</span><div className="playbook-audience-shift"><div><span>Before</span><strong>{PROOF.audienceFrom}</strong></div><span className="playbook-shift-arrow" aria-hidden="true">→</span><div><span>After</span><strong>{PROOF.audienceTo}</strong></div></div><p className="feature-description">From a mostly Indian audience to a larger share of US readers.</p></article>
        <article className="playbook-proof-card"><span className="section-label">Earned on my account</span><p className="playbook-revenue">{PROOF.octoberRevenue}<span>USD</span></p><p className="feature-description">{PROOF.octoberRevenueMonth} · Platform earnings for one month. This is my account, not a client payout.</p></article>
      </div>
      <p className="playbook-proof-note">Reported by <a href={AUTHOR.url} target="_blank" rel="noopener noreferrer">{AUTHOR.name} · {AUTHOR.followers} followers on X</a>. The 1-year analytics, the 15-month impression total, the audience figures, and the {PROOF.octoberRevenueMonth} earnings measure different things. None of them is presented as the cause of another.</p>
      <CaseStudy />
    </div>
  </section>
);

export default ResultsSection;
