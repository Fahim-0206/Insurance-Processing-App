import axios from 'axios';

const CustomerService = {
  fetchCustomers: async () => {
    try {
      const response = await axios.get('https://8081-daadeedcbecfdaacedbdfdaffabfbdede.premiumproject.examly.io/api/customers', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch customers');
    }
  },
  createCustomer: async (customer) => {
    try {
      const response = await axios.post('https://8081-daadeedcbecfdaacedbdfdaffabfbdede.premiumproject.examly.io/api/customers', customer, {
        headers: { 
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to create customer');
    }
  },
  updateCustomer: async (id, customer) => {
    try {
      const response = await axios.put(`https://8081-daadeedcbecfdaacedbdfdaffabfbdede.premiumproject.examly.io/api/customers/${id}`, customer, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to update customer');
    }
  },
};

export default CustomerService;