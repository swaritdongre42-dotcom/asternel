export default function Contact({ value }) {
  return value.startsWith('[') ? <code className="placeholder">{value}</code> : <a href={`mailto:${value}`}>{value}</a>;
}
