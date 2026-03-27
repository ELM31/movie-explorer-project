function Controls({ setSearchQuery, setCurrentPage, setCurrentSort }) {
  return (
    <div className="controls">
      <input
        placeholder="Search ... "
        onChange={(e) => {
          setSearchQuery(e.target.value);
          setCurrentPage(1);
        }}
      />

      <select onChange={(e) => setCurrentSort(e.target.value)}>
        <option value="">Sort by</option>
        <option value="release_date.asc">Release Asc</option>
        <option value="release_date.desc">Release Desc</option>
        <option value="vote_average.asc">Rating Asc</option>
        <option value="vote_average.desc">Rating Desc</option>
      </select>
    </div>
  );
}

export default Controls;