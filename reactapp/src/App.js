import React from 'react';
import { BrowserRouter as Router, Route, Link, Routes } from 'react-router-dom';
import CustomerRegistration from './components/CustomerRegistration';
import ClaimSubmission from './components/ClaimSubmission';
import ClaimList from './components/ClaimList';
import CustomerList from './components/CustomerList';
import ClaimDetail from './components/ClaimDetail';
import CustomerDetail from './components/CustomerDetail';

const App = () => (
  <Router>
    <nav className="main-nav">
      <Link to="/">Home</Link> | <Link to="/customers">Customers</Link> | 
      <Link to="/new-customer">New Customer</Link> | <Link to="/claims">Claims</Link> | 
      <Link to="/submit-claim">Submit Claim</Link>
    </nav>
    <div className="app-content">
      <Routes>
        <Route path="/customer-details/:id" element={<CustomerDetail />} />
        <Route path="/claim-details/:id" element={<ClaimDetail />} />
        <Route path="/new-customer" element={<CustomerRegistration />} />
        <Route path="/submit-claim" element={<ClaimSubmission />} />
        <Route path="/claims" element={<ClaimList />} />
        <Route path="/" element={
          <div className="home-container">
            <h2>Insurance Claim Processing System</h2>
            <p>Use the menu above to manage customers and claims.</p>
          </div>
        } />
        <Route path="/claim-details/:id" element={<ClaimDetail />} />
        <Route path="/customers" element={<CustomerList />} />
        <Route path="/customer-details/:id" element={<CustomerDetail />} />
      </Routes>
    </div>
  </Router>
);

export default App;