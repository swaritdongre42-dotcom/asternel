import site from '../config/site.json';

export default function StatusBadge({ status }) {
  const s = site.statuses[status];
  return s ? <span className="badge" data-status={status}>{s.label}</span> : null;
}
