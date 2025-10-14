import React from 'react';
import { Calendar, User, CheckCircle, Edit2, Trash2 } from 'lucide-react';

function TaskList({ tasks, users, projects, onEdit, onDelete }) {
  
//   const getUserName = (userId) => {
//     const user = users.find(u => u.id === userId);
//     return user ? user.name : 'Unknown User';
//   };

//   const getProjectName = (projectId) => {
//     if (!projectId) return 'No Project';
//     const project = projects.find(p => p.id === projectId);
//     return project ? project.name : 'Unknown Project';
//   };
const getUserName=(userId)=>users?.find(u=>u.id===userId)?.name||'Unknown User';
const getProjectName = (projectId) => projects?.find(p =>p.id===projectId)?.name||(projectId?'Unknown Project':'No Project');


  const getPriorityBadge=(priority)=>{
    const badges={
      1: {label:'Low',class: 'bg-success'},
      2: {label:'Medium',class: 'bg-warning'},
      3: {label:'High',class: 'bg-danger'}
    };
    const badge=badges[priority]||badges[1];
    return <span className={`badge ${badge.class}`}>{badge.label}</span>;
  };

  const formatDate=(dateString)=>{
    const date=new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year:'numeric', 
      month:'short', 
      day:'numeric' 
    });
  };

  const isOverdue=(dueDate,isCompleted)=>{
    if (isCompleted) return false;
    return new Date(dueDate)<new Date();
  };

  if (tasks.length===0){
    return (
      <div className="card shadow-sm">
        <div className="card-body">
          <div className="text-center py-5 text-muted">
            <p className="mb-0">No tasks found. Create your first task!</p>
          </div>
        </div>
      </div>
    );
  }

  return(
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th style={{ width:'20%'}}>Title</th>
                <th style={{ width:'25%'}}>Description</th>
                <th style={{ width:'12%'}}>Due Date</th>
                <th style={{ width:'10%'}}>Priority</th>
                <th style={{ width:'10%'}}>Status</th>
                <th style={{ width:'13%'}}>Assigned To</th>
                <th style={{ width:'13%'}}>Project</th>
                <th style={{ width:'10%'}}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map(task =>(
                <tr key={task.id} className={isOverdue(task.dueDate,task.isCompleted)?'table-warning':''}>
                  <td className="fw-semibold">{task.title}</td>
                  <td>
                    <small className="text-muted">
                      {task.description||'No description'}
                    </small>
                  </td>
                  <td>
                    <div className="d-flex align-items-center">
                      <Calendar size={14} className="me-1 text-muted" />
                      <small>{formatDate(task.dueDate)}</small>
                    </div>
                    {isOverdue(task.dueDate, task.isCompleted)&&(
                      <small className="text-danger d-block">Overdue</small>
                    )}
                  </td>
                  <td>{getPriorityBadge(task.priority)}</td>
                  <td>
                    {task.isCompleted ? (
                      <span className="badge bg-success">
                        <CheckCircle size={14} className="me-1" />
                        Completed
                      </span>
                    ) : (
                      <span className="badge bg-secondary">Pending</span>
                    )}
                  </td>
                  <td>
                    <div className="d-flex align-items-center">
                      <User size={14} className="me-1 text-muted" />
                      <small>{getUserName(task.userId)}</small>
                    </div>
                  </td>
                  <td>
                    <small className="text-muted">{getProjectName(task.projectId)}</small>
                  </td>
                  <td>
                    <div className="btn-group btn-group-sm" role="group">
                      <button 
                        className="btn btn-outline-primary"
                        onClick={()=>onEdit(task)}
                        title="Edit Task"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button 
                        className="btn btn-outline-danger"
                        onClick={()=>onDelete(task.id)}
                        title="Delete Task"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-3">
          <small className="text-muted">
            Showing {tasks.length} task{tasks.length!==1?'s':''}
          </small>
        </div>
      </div>
    </div>
  );
}
export default TaskList;