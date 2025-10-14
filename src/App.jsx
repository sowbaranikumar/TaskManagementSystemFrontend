
// import React, {useState,useEffect} from 'react';
// import {AlertCircle} from 'lucide-react';
// import api from './api/taskApi';
// import TaskList from './components/TaskList';
// import TaskModal from './components/TaskModal';
// import FilterBar from './components/FilterBar';
// import LoadingSpinner from './components/LoadingSpinner';
// import './App.css';

// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'


// function App(){
//   const [tasks, setTasks]=useState([]);
//   const [users, setUsers]=useState([]);
//   const [projects, setProjects]=useState([]);
//   const [loading, setLoading]=useState(true);
//   const [error, setError]=useState(null);
//   const [showModal, setShowModal]=useState(false);
//   const [editingTask, setEditingTask]=useState(null);
//   const [filterType, setFilterType]=useState('all');
//   const [selectedUser, setSelectedUser]=useState('');

//   useEffect(()=>{
//     loadInitialData();
//   }, []);

//   const loadInitialData=async()=>{
//     try{
//       setLoading(true);
//       setError(null);
//       const [tasksData,usersData,projectsData]=await Promise.all([
//         api.getTasks(),
//         api.getUsers(),
//         api.getProjects(),
//       ]);
//       setTasks(tasksData||[]);
//       setUsers(usersData||[]);
//       setProjects(projectsData||[]);
//     } catch (err){
//       console.error(err);
//       setError(err.message||'Failed to load data');
//     } finally{
//       setLoading(false);
//     }
//   };

//   const loadFilteredTasks=async(type,userId=null)=>{
//     try {
//       setLoading(true);
//       setError(null);
//       let tasksData=[];

//       if(type==='all'){
//         tasksData=await api.getTasks();
//       } else if (type==='user'&&userId){
//         tasksData=await api.getTasksByUser(userId);
//       } else if (type!=='user'){
//         tasksData=await api.getFilteredTasks(type, userId);
//       }

//       setTasks(tasksData||[]);
//     } catch (err){
//       console.error(err);
//       setError(err.message||'Failed to load tasks');
//     } finally{
//       setLoading(false);
//     }
//   };
//   const handleFilterChange=(type)=>{
//     setFilterType(type);
//     setSelectedUser('');
//     loadFilteredTasks(type);
//   };
//   const handleUserFilterChange=(userId)=>{
//     setSelectedUser(userId);
//     loadFilteredTasks('user',userId?parseInt(userId):null);
//   };
//   const handleCreateTask=()=>{
//     setEditingTask(null);
//     setShowModal(true);
//   };
//   const handleEditTask=(task)=>{
//     setEditingTask(task);
//     setShowModal(true);
//   };

//   const handleDeleteTask=async(id)=>{
//     if(!window.confirm('Are you sure you want to delete this task?')) return;
//     try{
//       await api.deleteTask(id);
//       setTasks((prev)=>prev.filter((t) =>t.id!==id));
//     } catch (err) {
//       console.error(err);
//       setError(err.message||'Failed to delete task');
//     }
//   };

//   const handleSaveTask=async(taskData)=>{
//     try{
//       if(editingTask){
//         await api.updateTask(editingTask.id,{...taskData,id:editingTask.id });
//         setTasks((prev)=>
//           prev.map((t)=>(t.id===editingTask.id?{...taskData,id:editingTask.id }:t))
//         );
//       }else{
//         const newTask=await api.createTask(taskData);
//         setTasks((prev)=>[...prev,newTask]);
//       }
//       setShowModal(false);
//       setEditingTask(null);
//     } catch (err) {
//       console.error(err);
//       setError(err.message||'Failed to save task');
//     }
//   };

//   const handleCloseModal=()=>{
//     setShowModal(false);
//     setEditingTask(null);
//   };

//   if (loading&&tasks.length===0){
//     return <LoadingSpinner />;
//   }

//   return (
//     <div className="app-container">
//       <div className="container-fluid py-4">
//         <div className="row mb-4">
//           <div className="col">
//             <h1 className="display-4 mb-2">Task Management System</h1>
//             <p className="text-muted">Manage and track your tasks efficiently</p>

//             {error&&(
//               <div className="alert alert-danger alert-dismissible fade show" role="alert">
//                 <AlertCircle size={20} className="me-2"/>
//                 {error}
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={()=>setError(null)}
//                   aria-label="Close"
//                 />
//               </div>
//             )}

//             <FilterBar
//               filterType={filterType}
//               selectedUser={selectedUser}
//               users={users||[]}
//               onFilterChange={handleFilterChange}
//               onUserChange={handleUserFilterChange}
//               onCreateTask={handleCreateTask}
//             />

//             <TaskList
//               tasks={tasks||[]}
//               users={users||[]}
//               projects={projects||[]}
//               onEdit={handleEditTask}
//               onDelete={handleDeleteTask}
//             />
//           </div>
//         </div>
//       </div>
//         {showModal&&(
//         <TaskModal
//           task={editingTask}
//           users={users||[]}
//           projects={projects||[]}
//           onSave={handleSaveTask}
//           onClose={handleCloseModal}
//         />
//       )}
//     </div>
//   );
// }


// export default App

// import React, {useState,useEffect} from 'react';
// import {AlertCircle} from 'lucide-react';
// import api from './api/taskApi';
// import TaskList from './components/TaskList';
// import TaskModal from './components/TaskModal';
// import FilterBar from './components/FilterBar';
// import LoadingSpinner from './components/LoadingSpinner';
// import './App.css';

// function App(){
//   const [tasks, setTasks]=useState([]);
//   const [users, setUsers]=useState([]);
//   const [projects, setProjects]=useState([]);
//   const [loading, setLoading]=useState(true);
//   const [error, setError]=useState(null);
//   const [showModal, setShowModal]=useState(false);
//   const [editingTask, setEditingTask]=useState(null);
//   const [filterType, setFilterType]=useState('all');
//   const [selectedUser, setSelectedUser]=useState('');

//   useEffect(()=>{
//     loadInitialData();
//   }, []);

//   const loadInitialData=async()=>{
//     try{
//       setLoading(true);
//       setError(null);
//       const [tasksData,usersData,projectsData]=await Promise.all([
//         api.getTasks(),
//         api.getUsers(),
//         api.getProjects(),
//       ]);
//       setTasks(tasksData||[]);
//       setUsers(usersData||[]);
//       setProjects(projectsData||[]);
//     } catch (err){
//       console.error(err);
//       setError(err.message||'Failed to load data');
//     } finally{
//       setLoading(false);
//     }
//   };

//   const loadFilteredTasks=async(type,userId=null)=>{
//     try {
//       setLoading(true);
//       setError(null);
//       let tasksData=[];

//       if(type==='all'){
//         tasksData=await api.getTasks();
//       } else if (type==='user'&&userId){
//         tasksData=await api.getTasksByUser(userId);
//       } else if (type!=='user'){
//         tasksData=await api.getFilteredTasks(type, userId);
//       }

//       setTasks(tasksData||[]);
//     } catch (err){
//       console.error(err);
//       setError(err.message||'Failed to load tasks');
//     } finally{
//       setLoading(false);
//     }
//   };
//   const handleFilterChange=(type)=>{
//     setFilterType(type);
//     setSelectedUser('');
//     loadFilteredTasks(type);
//   };
//   const handleUserFilterChange=(userId)=>{
//     setSelectedUser(userId);
//     loadFilteredTasks('user',userId?parseInt(userId):null);
//   };
//   const handleCreateTask=()=>{
//     setEditingTask(null);
//     setShowModal(true);
//   };
//   const handleEditTask=(task)=>{
//     setEditingTask(task);
//     setShowModal(true);
//   };

//   const handleDeleteTask=async(id)=>{
//     if(!window.confirm('Are you sure you want to delete this task?')) return;
//     try{
//       await api.deleteTask(id);
//       setTasks((prev)=>prev.filter((t) =>t.id!==id));
//     } catch (err) {
//       console.error(err);
//       setError(err.message||'Failed to delete task');
//     }
//   };

//   const handleSaveTask=async(taskData)=>{
//     try{
//       if(editingTask){
//         await api.updateTask(editingTask.id,{...taskData,id:editingTask.id });
//         setTasks((prev)=>
//           prev.map((t)=>(t.id===editingTask.id?{...taskData,id:editingTask.id }:t))
//         );
//       }else{
//         const newTask=await api.createTask(taskData);
//         setTasks((prev)=>[...prev,newTask]);
//       }
//       setShowModal(false);
//       setEditingTask(null);
//     } catch (err) {
//       console.error(err);
//       setError(err.message||'Failed to save task');
//     }
//   };

//   const handleCloseModal=()=>{
//     setShowModal(false);
//     setEditingTask(null);
//   };

//   if (loading&&tasks.length===0){
//     return <LoadingSpinner />;
//   }

//   return (
//     <div className="app-container">
//       <div className="container-fluid py-4">
//         <div className="row mb-4">
//           <div className="col">
//             <h1 className="display-4 mb-2">Task Management System</h1>
//             <p className="text-muted">Manage and track your tasks efficiently</p>

//             {error&&(
//               <div className="alert alert-danger alert-dismissible fade show" role="alert">
//                 <AlertCircle size={20} className="me-2"/>
//                 {error}
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={()=>setError(null)}
//                   aria-label="Close"
//                 />
//               </div>
//             )}

//             <FilterBar
//               filterType={filterType}
//               selectedUser={selectedUser}
//               users={users||[]}
//               onFilterChange={handleFilterChange}
//               onUserChange={handleUserFilterChange}
//               onCreateTask={handleCreateTask}
//             />

//             <TaskList
//               tasks={tasks||[]}
//               users={users||[]}
//               projects={projects||[]}
//               onEdit={handleEditTask}
//               onDelete={handleDeleteTask}
//             />
//           </div>
//         </div>
//       </div>
//         {showModal&&(
//         <TaskModal
//           task={editingTask}
//           users={users||[]}
//           projects={projects||[]}
//           onSave={handleSaveTask}
//           onClose={handleCloseModal}
//         />
//       )}
//     </div>
//   );
// }


// export default App;




// import React from "react";
// function App() {
//   return (
//     <div style={{padding:40,fontSize:20}}>
//       ✅ React App Loaded Successfully
//     </div>
//   );
// }
// export default App;


import React, { useState, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';
import api from './api/taskApi';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';
import FilterBar from './components/FilterBar';
import LoadingSpinner from './components/LoadingSpinner';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [selectedUser, setSelectedUser] = useState('');

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [tasksData, usersData, projectsData] = await Promise.all([
        api.getTasks(),
        api.getUsers(),
        api.getProjects(),
      ]);
      setTasks(tasksData || []);
      setUsers(usersData || []);
      setProjects(projectsData || []);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const loadFilteredTasks = async (type, userId = null) => {
    try {
      setLoading(true);
      setError(null);
      let tasksData = [];

      if (type === 'all') {
        tasksData = await api.getTasks();
      } else if (type === 'user' && userId) {
        tasksData = await api.getTasksByUser(userId);
      } else if (type !== 'user') {
        tasksData = await api.getFilteredTasks(type, userId);
      }

      setTasks(tasksData || []);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (type) => {
    setFilterType(type);
    setSelectedUser('');
    loadFilteredTasks(type);
  };

  const handleUserFilterChange = (userId) => {
    setSelectedUser(userId);
    loadFilteredTasks('user', userId ? parseInt(userId) : null);
  };

  const handleCreateTask = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await api.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to delete task');
    }
  };

  const handleSaveTask = async (taskData) => {
    try {
      if (editingTask) {
        await api.updateTask(editingTask.id, { ...taskData, id: editingTask.id });
        setTasks((prev) =>
          prev.map((t) => (t.id === editingTask.id ? { ...taskData, id: editingTask.id } : t))
        );
      } else {
        const newTask = await api.createTask(taskData);
        setTasks((prev) => [...prev, newTask]);
      }
      setShowModal(false);
      setEditingTask(null);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to save task');
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingTask(null);
  };

  if (loading && tasks.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <div className="app-container">
      <div className="container-fluid py-4">
        <div className="row mb-4">
          <div className="col">
            <h1 className="display-4 mb-2">Task Management System</h1>
            <p className="text-muted">Manage and track your tasks efficiently</p>

            {error && (
              <div className="alert alert-danger alert-dismissible fade show" role="alert">
                <AlertCircle size={20} className="me-2" />
                {error}
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setError(null)}
                  aria-label="Close"
                />
              </div>
            )}

            <FilterBar
              filterType={filterType}
              selectedUser={selectedUser}
              users={users || []}
              onFilterChange={handleFilterChange}
              onUserChange={handleUserFilterChange}
              onCreateTask={handleCreateTask}
            />

            <TaskList
              tasks={tasks || []}
              users={users || []}
              projects={projects || []}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
            />
          </div>
        </div>
      </div>

      {showModal && (
        <TaskModal
          task={editingTask}
          users={users || []}
          projects={projects || []}
          onSave={handleSaveTask}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;

