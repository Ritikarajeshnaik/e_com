import axios from 'axios';

const API_URL = 'http://localhost:8080/api/customers'; // Adjust to match backend

const CustomerService = {
  getCustomers: () => {
    return axios.get(API_URL);
  },

  createCustomer: (customer) => {
    return axios.post(API_URL, customer);
  },

  deleteCustomer: (id) => {
    return axios.delete(`${API_URL}/${id}`);
  }
};

export default CustomerService;
