export const GridLines: React.FC = () => (
  <div className="grid">
    {[...Array(9)].map((_, i) => (
      <div key={i} className="grid-cell"></div>
    ))}
  </div>
);