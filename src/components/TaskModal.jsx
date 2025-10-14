import React, { useState, useEffect } from 'react';

function TaskModal({ task, users, projects, onSave, onClose }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 1,
    isCompleted: false,
    userId: '',
    projectId: ''
  });

  const [errors, setErrors]=useState({});

  useEffect(() =>{
    if (task) {
      setFormData({
        title: task.title || '',
        description: task.description || '',
        dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '',
        priority: task.priority || 1,
        isCompleted: task.isCompleted || false,
        userId: task.userId || '',
        projectId: task.projectId || ''
      });
    }
  }, [task]);

  const validateForm = ()=>{
    const newErrors = {};
    
    if (!formData.title.trim()){
      newErrors.title='Title is required';
    }
    
    if (!formData.dueDate){
      newErrors.dueDate='Due date is required';
    }
    
    if (!formData.userId){
      newErrors.userId='Please assign the task to a user';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length===0;
  };

  const handleSubmit=(e)=>{
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    const taskData = {
      ...formData,
      userId: parseInt(formData.userId),
      projectId: formData.projectId ? parseInt(formData.projectId) : null,
      priority: parseInt(formData.priority),
      dueDate: new Date(formData.dueDate).toISOString()
    };
    
    onSave(taskData);
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });

    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{task ? 'Edit Task' : 'Create New Task'}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          
          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label">Title <span className="text-danger">*</span></label>
              <input
                type="text"
                className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="Enter task title"
              />
              {errors.title && <div className="invalid-feedback">{errors.title}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                rows="3"
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Enter task description (optional)"
              />
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Due Date <span className="text-danger">*</span></label>
                <input
                  type="date"
                  className={`form-control ${errors.dueDate ? 'is-invalid' : ''}`}
                  value={formData.dueDate}
                  onChange={(e) => handleChange('dueDate', e.target.value)}
                />
                {errors.dueDate && <div className="invalid-feedback">{errors.dueDate}</div>}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Priority <span className="text-danger">*</span></label>
                <select
                  className="form-select"
                  value={formData.priority}
                  onChange={(e) => handleChange('priority', e.target.value)}
                >
                  <option value="1">Low</option>
                  <option value="2">Medium</option>
                  <option value="3">High</option>
                </select>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Assign To <span className="text-danger">*</span></label>
                <select
                  className={`form-select ${errors.userId ? 'is-invalid' : ''}`}
                  value={formData.userId}
                  onChange={(e) => handleChange('userId', e.target.value)}
                >
                  <option value="">Select User</option>
                  {users.map(user => (
                    <option key={user.id} value={user.id}>{user.name}</option>
                  ))}
                </select>
                {errors.userId && <div className="invalid-feedback">{errors.userId}</div>}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Project</label>
                <select
                  className="form-select"
                  value={formData.projectId}
                  onChange={(e) => handleChange('projectId', e.target.value)}
                >
                  <option value="">No Project</option>
                  {projects.map(project => (
                    <option key={project.id} value={project.id}>{project.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id="isCompleted"
                checked={formData.isCompleted}
                onChange={(e) => handleChange('isCompleted', e.target.checked)}
              />
              <label className="form-check-label" htmlFor="isCompleted">
                Mark as Completed
              </label>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="button" className="btn btn-primary" onClick={handleSubmit}>
              {task?'Update Task':'Create Task'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskModal;