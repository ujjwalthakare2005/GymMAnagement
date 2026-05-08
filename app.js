const { useState } = React;

function App() {
  const [members, setMembers] = useState([]);
  const [name, setName] = useState("");
  const [plan, setPlan] = useState("");

  const addMember = () => {
    if (name && plan) {
      setMembers([...members, { name, plan }]);
      setName("");
      setPlan("");
    }
  };

  return (
    <div>
      <div className="navbar">Gym Management System</div>

      <div className="container">
        
        <div className="sidebar">
          <ul>
            <li>Dashboard</li>
            <li>Members</li>
            <li>Trainers</li>
            <li>Plans</li>
          </ul>
        </div>

        <div className="content">
          
          <div className="card">
            <h3>Add Member</h3>
            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Enter Plan"
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
            />
            <button onClick={addMember}>Add</button>
          </div>

          <div className="card">
            <h3>Member List</h3>
            {members.length === 0 && <p>No members added</p>}
            <ul>
              {members.map((m, index) => (
                <li key={index}>
                  {m.name} - {m.plan}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);