import axios from 'axios';
const API_BASE_URL='https://localhost:7078/api';

const api={
  getTasks:async()=>{
    const { data }=await axios.get(`${API_BASE_URL}/tasks`);
    return data.response||data;
  },

  getTaskById:async (id)=>{
    const { data }=await axios.get(`${API_BASE_URL}/tasks/${id}`);
    return data.response||data;
  },

  getTasksByUser:async(userId)=>{
    const { data }=await axios.get(`${API_BASE_URL}/tasks/user/${userId}`);
    return data.response||data;
  },

  getFilteredTasks:async(type,userId=null)=>{
    let url=`${API_BASE_URL}/tasks/filter?type=${type}`;
    if (userId) url += `&userId=${userId}`;
    const { data }=await axios.get(url);
    return data.response||data;
  },

  createTask:async(task)=>{
    try {
      const {data}=await axios.post(`${API_BASE_URL}/tasks`,task);
      return data.response||data;
    } catch (error) {
      throw new Error(
        error.response?.data?.errorMsg?.join(', ')||'Failed to create task'
      );
    }
  },

  updateTask:async(id,task)=>{
    try {
      await axios.put(`${API_BASE_URL}/tasks/${id}`,task);
      return true;
    } catch (error) {
      throw new Error(
        error.response?.data?.errorMsg?.join(', ')||'Failed to update task'
      );
    }
  },

  deleteTask:async(id)=>{
    await axios.delete(`${API_BASE_URL}/tasks/${id}`);
    return true;
  },

  getUsers:async()=>{
    const { data }=await axios.get(`${API_BASE_URL}/users`);
    return data.response||data;
  },
  getUserById:async(id)=>{
    const { data }=await axios.get(`${API_BASE_URL}/users/${id}`);
    return data.response||data;
  },
  getProjects:async()=>{
    const { data }=await axios.get(`${API_BASE_URL}/projects`);
    return data.response||data;
  },
  getProjectById:async(id)=>{
    const { data }=await axios.get(`${API_BASE_URL}/projects/${id}`);
    return data.response||data;
  }
};
export default api;



