function ProblemList({ problems, handleSolved, handleDelete }) {
  const solvedCount = problems.filter((p) => p.solved).length

  return (
    <div>
      <div className="list-header">
        <h2 className="section-title">My Problems</h2>
        <span className="count">{solvedCount} / {problems.length} solved</span>
      </div>

      {problems.length === 0 && (
        <p className="empty">No problems yet. Add your first one above.</p>
      )}

      {problems.map((p) => (
        <div key={p._id} className="problem-card">
          <div className="problem-info">
            <span className={p.solved ? "problem-title done" : "problem-title"}>
              {p.title}
            </span>
            <span className={`badge badge-${p.difficulty?.toLowerCase()}`}>
              {p.difficulty}
            </span>
          </div>

          <div className="problem-actions">
            <button
              className={p.solved ? "btn-small btn-undo" : "btn-small btn-solve"}
              onClick={() => handleSolved(p._id, p.solved)}
            >
              {p.solved ? "Undo" : "Mark solved"}
            </button>
            <button className="btn-small btn-delete" onClick={() => handleDelete(p._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ProblemList