import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {

  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');

  const [editId, setEditId] = useState(null);

  const API = 'http://localhost:5000/tasks';

  const fetchTasks = async () => {

    const res = await axios.get(API);

    setTasks(res.data);

  };

  useEffect(() => {
    fetchTasks();
  }, []);


  // SAVE TASK
  const saveTask = async () => {

    if(!title || !description || !dueDate) {
      alert('All fields required');
      return;
    }

    const taskData = {
      title,
      description,
      priority,
      dueDate
    };

    // UPDATE
    if(editId) {

      await axios.put(`${API}/${editId}`, taskData);

      setEditId(null);

    }

    // CREATE
    else {

      await axios.post(API, taskData);

    }

    setTitle('');
    setDescription('');
    setPriority('Medium');
    setDueDate('');

    fetchTasks();

  };


  // DELETE TASK
  const deleteTask = async (id) => {

    await axios.delete(`${API}/${id}`);

    fetchTasks();

  };


  // EDIT TASK
  const editTask = (task) => {

    setTitle(task.title);
    setDescription(task.description);
    setPriority(task.priority);
    setDueDate(task.dueDate);

    setEditId(task._id);

  };


  // TOGGLE STATUS
  const toggleStatus = async (task) => {

    const updatedStatus =
      task.status === 'Pending'
      ? 'Completed'
      : 'Pending';

    await axios.put(`${API}/${task._id}`, {

      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.dueDate,
      status: updatedStatus

    });

    fetchTasks();

  };


  const completedTasks =
    tasks.filter(task => task.status === 'Completed').length;

  const pendingTasks =
    tasks.filter(task => task.status === 'Pending').length;


  return (

    <div>

      <div className='navbar'>

        <h1>Task Management Dashboard</h1>

      </div>


      <div className='dashboard'>

        <div className='dashboard-card'>

          <h2>{tasks.length}</h2>

          <p>Total Tasks</p>

        </div>

        <div className='dashboard-card'>

          <h2>{pendingTasks}</h2>

          <p>Pending</p>

        </div>

        <div className='dashboard-card'>

          <h2>{completedTasks}</h2>

          <p>Completed</p>

        </div>

      </div>


      <div className='task-form'>

        <h2>Create Task</h2>

        <input
          type='text'
          placeholder='Task Title'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder='Description'
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <input
          type='date'
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button onClick={saveTask}>

          {
            editId
            ? 'Update Task'
            : 'Add Task'
          }

        </button>

      </div>


      <div className='tasks-grid'>

        {
          tasks.map(task => (

            <div className='task-card' key={task._id}>

              <h2>{task.title}</h2>

              <p>{task.description}</p>

              <span className={`badge ${task.priority}`}>
                {task.priority}
              </span>

              <p>Due: {task.dueDate}</p>

              <p>Status: {task.status}</p>

              <div className='buttons'>

                <button
                  onClick={() => toggleStatus(task)}
                >
                  Toggle Status
                </button>

                <button
                  onClick={() => editTask(task)}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTask(task._id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))
        }

      </div>

    </div>
  );
}

export default App;