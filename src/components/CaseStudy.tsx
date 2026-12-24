import { CASE_STUDIES } from '../data/services';
import './CaseStudy.css';

const CaseStudy = () => (
  <div className="playbook-case-studies">
    <div className="case-header"><span className="case-label">Client accounts</span><h3 className="case-title">Accounts I write for.</h3><p className="case-subtitle">Four client accounts. Reported results for the period behind each number. Names stay private.</p></div>
    {CASE_STUDIES.map((study) => (
      <article className="stats-dashboard" key={study.id}>
        <div className="dashboard-header"><div><p className="playbook-case-identity">{study.identity}</p><h4 className="dashboard-title">{study.summary}</h4><p className="playbook-case-period">{study.period}</p></div></div>
        <p className="playbook-case-detail">{study.detail}</p>
        <dl className="dashboard-grid">{study.stats.map((stat) => <div className="dashboard-stat" key={stat.label}><dt className="d-stat-label">{stat.label}</dt><dd className="d-stat-value">{stat.value}</dd><dd className="d-stat-sub">{stat.note}</dd></div>)}</dl>
        {study.highlights && (
          <ul className="playbook-case-highlights">{study.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
        )}
        {study.image && (
          <figure className="playbook-proof-shot">
            <a href={study.image.src} target="_blank" rel="noopener noreferrer">
              <img src={study.image.src} alt={study.image.alt} />
            </a>
            <figcaption>{study.image.caption} <a href={study.image.src} target="_blank" rel="noopener noreferrer">Open full screenshot</a>.</figcaption>
          </figure>
        )}
      </article>
    ))}
    <p className="playbook-proof-note">Client-reported figures for the periods shown. Percentage changes are shown where supplied. Public views and impressions count views, not unique people. Starting points differ, and these numbers are not a forecast for the next account.</p>
  </div>
);

export default CaseStudy;
