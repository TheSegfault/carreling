const items = [
  "Salles de bain",
  "Cuisines & crédences",
  "Sols intérieurs",
  "Terrasses & extérieurs",
  "Mosaïque & pose décorative",
  "Rénovations complètes",
];
const doubled = [...items, ...items];

export default function Strip() {
  return (
    <div className="strip">
      <div className="strip-track">
        {doubled.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
}
