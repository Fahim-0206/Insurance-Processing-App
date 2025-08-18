// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './Login.css';

// const Login = ({ setIsAuthenticated }) => {
//   const [credentials, setCredentials] = useState({ email: '', password: '' });
//   const [message, setMessage] = useState('');
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setCredentials({ ...credentials, [name]: value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await fetch('https://8081-daadeedcbecfdaacedbdfdaffabfbdede.premiumproject.examly.io/api/auth/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(credentials),
//       });
//       if (response.ok) {
//         const data = await response.json();
//         localStorage.setItem('token', data.token);
//         setIsAuthenticated(true);
//         navigate('/');
//       } else {
//         setMessage('Invalid credentials');
//       }
//     } catch (error) {
//       setMessage('Network error occurred');
//     }
//   };

//   return (
//     <div className="form-container">
//       <h2>Login</h2>
//       <form onSubmit={handleSubmit}>
//         <input name="email" value={credentials.email} onChange={handleChange} placeholder="Email" />
//         <input name="password" type="password" value={credentials.password} onChange={handleChange} placeholder="Password" />
//         <button type="submit" className="btn-primary">Login</button>
//       </form>
//       {message && <div className="error">{message}</div>}
//     </div>
//   );
// };

// export default Login;