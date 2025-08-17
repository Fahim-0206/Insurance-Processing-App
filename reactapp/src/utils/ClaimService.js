import axios from 'axios';

const ClaimService = {
  fetchClaims: async (status) => {
    try {
      const response = await axios.get(`https://8081-daadeedcbecfdaacedbdfdaffabfbdede.premiumproject.examly.io/api/claims?status=${status || 'ALL'}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch claims');
    }
  },
  createClaim: async (claim, files) => {
    try {
      const formData = new FormData();
      Object.entries(claim).forEach(([key, value]) => formData.append(key, value));
      files.forEach(file => formData.append('files', file));
      const response = await axios.post('https://8081-daadeedcbecfdaacedbdfdaffabfbdede.premiumproject.examly.io/api/claims/submit', formData, {
        headers: { 
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to create claim');
    }
  },
  updateClaim: async (id, claim) => {
    try {
      const response = await axios.put(`https://8081-daadeedcbecfdaacedbdfdaffabfbdede.premiumproject.examly.io/api/claims/${id}`, claim, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to update claim');
    }
  },
};

export default ClaimService;