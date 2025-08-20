import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SignIn from './pages/auth/signIn';
import SignUp from './pages/auth/signUp';
import Dashboard from './pages/dashboard';
import { Provider } from 'react-redux';
import { store } from './redux/store';
const PublicRoute = ({ component }) => {
  const token = localStorage.getItem("token");
  return !token ? component : <Navigate to="/dashboard" />;
};

const PrivateRoute = ({ component }) => {
  const token = localStorage.getItem("token");
  return token ? component : <Navigate to="/signin" />;
};

function App() {
  return (
    <Provider store={store}>
    <Router>
      <Routes>
        <Route path="/signin" element={<PublicRoute component={<SignIn />} />} />
        <Route path="/signup" element={<PublicRoute component={<SignUp />} />} />
        <Route path="/dashboard" element={<PrivateRoute component={<Dashboard />} />} />
        <Route path="*" element={<Navigate to="/signin" />} />
      </Routes>
    </Router>
    </Provider>
  );
}

export default App;