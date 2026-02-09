function FilterSidebar({ products, filters, setFilters }) {
  const toggle = (type, value) => {
    setFilters(prev => {
      const arr = prev[type] || [];
      return {
        ...prev,
        [type]: arr.includes(value)
          ? arr.filter(v => v !== value)
          : [...arr, value]
      };
    });
  };

  const getUnique = key => {
    const all = products.map(p => p[key]).filter(Boolean);
    if (key === "sizes") return [...new Set(all.flat())];
    return [...new Set(all)];
  };

  const brands = getUnique("brand");
  const colors = getUnique("color");
  const sizes = getUnique("sizes");

  return (
    <div className="filter-sidebar">
      <h3>Brand</h3>
      {brands.map(b => (
        <label key={b}>
          <input type="checkbox" onChange={() => toggle("brand", b)} />
          {b}
        </label>
      ))}

      <h3>Price</h3>
      {[1000, 2000, 3000, 5000].map(p => (
        <label key={p}>
          <input type="checkbox" onChange={() => toggle("price", p)} />
          Under ₹{p}
        </label>
      ))}

      <h3>Color</h3>
      {colors.map(c => (
        <label key={c}>
          <input type="checkbox" onChange={() => toggle("color", c)} />
          {c}
        </label>
      ))}

      <h3>Size</h3>
      {sizes.map(s => (
        <label key={s}>
          <input type="checkbox" onChange={() => toggle("sizes", s)} />
          {s}
        </label>
      ))}

      <h3>Discount</h3>
      {[10, 20, 30, 40, 50].map(d => (
        <label key={d}>
          <input type="checkbox" onChange={() => toggle("discount", d)} />
          {d}% & above
        </label>
      ))}
    </div>
  );
}

export default FilterSidebar;
