import React from 'react';
import { Filter, Plus } from 'lucide-react';

function FilterBar({ 
  filterType, 
  selectedUser, 
  users, 
  onFilterChange, 
  onUserChange, 
  onCreateTask 
}) {
  
  return (
    <div className="row g-3 mb-4">
      <div className="col-md-3">
        <label className="form-label text-muted small mb-1">
          <Filter size={14} className="me-1" />
          Filter Tasks
        </label>
        <select 
          className="form-select" 
          value={filterType}
          onChange={(e)=>onFilterChange(e.target.value)}
        >
          <option value="all">All Tasks</option>
          <option value="user">By User</option>
          <option value="due-this-week">Due This Week</option>
          <option value="overdue-or-incomplete">Overdue/Incomplete</option>
        </select>
      </div>
      
      {filterType==='user'&& (
        <div className="col-md-3">
          <label className="form-label text-muted small mb-1">Select User</label>
          <select 
            className="form-select" 
            value={selectedUser}
            onChange={(e) => onUserChange(e.target.value)}
          >
          <option value="">All Users</option>
            {users?.map(user =>(
              <option key={user.id} value={user.id}>
                {user.name} ({user.email})
              </option>
            ))}
            
          </select>
        </div>
      )}
     <div className="col-md-auto ms-auto align-self-end">
        <button className="btn btn-primary" onClick={onCreateTask}>
          <Plus size={20} className="me-2" />
          Create Task
        </button>
      </div>
    </div>
  );
}

export default FilterBar;