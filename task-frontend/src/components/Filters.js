function Filters({ setFilter, setSearch }) {
  return (
    <div className="filters">
      <div>
        Filter:
        <select onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>todo</option>
          <option>inprogress</option>
          <option>completed</option>
        </select>
      </div>

      <div>
        Search:
        <input onChange={(e) => setSearch(e.target.value)} />
      </div>
    </div>
  );
}

export default Filters;