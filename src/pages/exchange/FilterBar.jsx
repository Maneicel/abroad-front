export default function FilterBar({ searchTerm, setSearchTerm, sortBy, setSortBy }) {
  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="검색"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="name">이름순</option>
        <option value="change">전일대비순</option>
      </select>
    </div>
  );
}