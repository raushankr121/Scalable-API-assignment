import React, { useEffect, useState } from 'react';
import axios from 'axios';

// Get the base URL from your .env file
const API_URL = import.meta.env.VITE_API_URL;

const TaskDashboard = ({ viewMode, user }) => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const token = localStorage.getItem('token');

  // Fetch Tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${API_URL}/tasks`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks", err);
    }
  };

  useEffect(() => {
    if (token) {
      fetchTasks();
    }
  }, [token]);

  // Add Task
  const handleAddTask = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/tasks`, { title, description }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks([...tasks, res.data]);
      setTitle('');
      setDescription('');
    } catch (err) {
      alert("Failed to add task.");
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await axios.delete(`${API_URL}/tasks/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setTasks(tasks.filter(task => task._id !== id));
      } catch (err) {
        alert("Action failed.");
      }
    }
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* --- ADD TASK FORM SECTION --- */}
      <section style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        <h3 style={{ marginTop: 0, marginBottom: '20px', fontSize: '1.3rem', fontWeight: '700', color: '#2c3e50' }}>
          ➕ Create New Task
        </h3>
        <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <input 
            type="text" 
            placeholder="Task Title" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            required 
            style={{ padding: '12px 15px', flex: '1 1 200px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '1rem' }}
          />
          <input 
            type="text" 
            placeholder="Detailed description..." 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            required 
            style={{ padding: '12px 15px', flex: '2 1 300px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '1rem' }}
          />
          <button type="submit" style={{ padding: '12px 25px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '6px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' }}>
            Add Task
          </button>
        </form>
      </section>

      {/* --- TASK LIST SECTION --- */}
      <section style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '700', color: '#2c3e50' }}>
            {viewMode === 'admin' ? "System Tasks (Admin View)" : "My Tasks"}
          </h2>
          <span style={{ fontSize: '0.9rem', color: '#7f8c8d', backgroundColor: '#f1f2f6', padding: '5px 15px', borderRadius: '20px', fontWeight: 'bold' }}>
            Count: {tasks.filter(t => viewMode === 'admin' || (user && t.user === user.id)).length}
          </span>
        </div>
        
        {tasks.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#7f8c8d', fontStyle: 'italic' }}>No tasks found.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #f1f2f6' }}>
                  <th style={{ padding: '15px 10px', color: '#7f8c8d', fontSize: '0.85rem' }}>Details</th>
                  <th style={{ padding: '15px 10px', color: '#7f8c8d', fontSize: '0.85rem' }}>Status</th>
                  <th style={{ padding: '15px 10px', textAlign: 'right', color: '#7f8c8d', fontSize: '0.85rem' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tasks
                  .filter(task => viewMode === 'admin' || (user && task.user === user.id))
                  .map(task => (
                    <tr key={task._id} style={{ borderBottom: '1px solid #f8f9fa' }}>
                      <td style={{ padding: '20px 10px' }}>
                        <strong style={{ fontSize: '1.05rem', color: '#2c3e50' }}>{task.title}</strong>
                        <div style={{ color: '#7f8c8d', fontSize: '0.9rem', marginTop: '4px' }}>{task.description}</div>
                      </td>
                      <td style={{ padding: '20px 10px' }}>
                        <span style={{ padding: '4px 10px', backgroundColor: '#d4edda', color: '#155724', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                          {task.status.toUpperCase()}
                        </span>
                      </td>
                      <td style={{ padding: '20px 10px', textAlign: 'right' }}>
                        <button 
                          onClick={() => deleteTask(task._id)} 
                          style={{ color: '#dc3545', background: 'none', border: '1px solid #dc3545', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer' }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

    </div>
  );
};

export default TaskDashboard;