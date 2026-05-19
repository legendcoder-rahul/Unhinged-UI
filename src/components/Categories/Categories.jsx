import { useState } from 'react';

const Categories = ({ categories }) => {
  const [active, setActive] = useState(3);

  return (
    <section className="section" id="categories-section">
      <h2 className="section-title">Explore Categories</h2>
      <div className="categories">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className={`category-item ${active === cat.id ? 'active' : ''}`}
            onClick={() => setActive(cat.id)}
            id={`category-${cat.id}`}
          >
            <div className="category-icon">{cat.icon}</div>
            <span className="category-name">{cat.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
