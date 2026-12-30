function ProblemForm({ title, setTitle, difficulty, setDifficulty, handleAdd }) {
  return (
    <div className="form-section">
      <h2 className="section-title">Add Problem</h2>
      <div className="form-row">
        <input
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Problem title (e.g. Two Sum)"
        />
        <select
          className="input select"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="">Difficulty</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
        <button className="btn" onClick={handleAdd}>Add</button>
      </div>
    </div>
  )
}

export default ProblemForm