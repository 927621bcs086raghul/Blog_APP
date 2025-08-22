// import React from "react";
// import Header from "../../components/dashboard/Header";

// const Dashboard = () => {
//   return (
//     <div>
//       <Header />
//     </div>
//   );
// };

// export default Dashboard;

import React from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Header from "../../components/dashboard/Header";
import ProfileUpdate from "../auth/ProfileUpdate";
import '../../styles/dashboard/index.css';

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  // background is previous location when navigated via Link/button
  const background = location;
  return (
    <div className="dashboard-container">
      <Header />
    </div>
  );
};

export default Dashboard;
