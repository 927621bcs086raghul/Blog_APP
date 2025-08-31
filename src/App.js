import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import SignIn from './pages/auth/signIn';
import SignUp from './pages/auth/signUp';
import Dashboard from './pages/dashboard';
import Post from './pages/PostAuth/Post';
import ProfileUpdate from './pages/auth/ProfileUpdate';
import ViewPost from './pages/PostAuth/ViewPost';
const PublicRoute = ({ component }) => {
  const token = localStorage.getItem("token");
  return !token ? component : <Navigate to="/dashboard" />;
};

const PrivateRoute = ({ component }) => {
  const token = localStorage.getItem("token");
  return token ? component : <Navigate to="/signin" />;
};

function AppRoutes() {
  const location = useLocation();
  const background = location.state?.background;

  return (
    <>
      {/* <Routes >
        <Route path="/signin" element={<PublicRoute component={<SignIn />} />} />
        <Route path="/signup" element={<PublicRoute component={<SignUp />} />} />
        <Route path="/dashboard" element={<PrivateRoute component={<Dashboard />} />} />
        <Route path="*" element={<Navigate to="/signin" />} />
        <Route path="/posts" element={<PrivateRoute component={<Post/>}/>}/>
        <Route path="/post/:id" element={<ViewPost />} />
        
      </Routes> */}
<Dashboard/>
      {/* {background && (
        <Routes>
          <Route path="/profile" element={<PrivateRoute component={<ProfileUpdate />} />} />
        </Routes>
      )} */}
    </>
  );
}

 function App() {
  return (
    <Provider store={store}>
      <Router>
        <AppRoutes />
      </Router>
    </Provider>
  );
}
export default App;