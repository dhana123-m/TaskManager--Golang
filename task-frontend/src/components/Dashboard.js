function Dashboard({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === "completed").length;
  const pending = tasks.filter(t => t.status !== "completed").length;

  return (
    <div className="dashboard">
      <div className="card">Total: {total}</div>
      <div className="card">Completed: {completed}</div>
      <div className="card">Pending: {pending}</div>
    </div>
  );
}

export default Dashboard;