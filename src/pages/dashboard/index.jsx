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
import '../../styles/dashboard/index.css';
import { Layout,Input } from "antd";
import { SiderContext } from "antd/es/layout/Sider";
const {Header:AntHeader,Sider,Content} =Layout;
const {Search} = Input;
const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  // background is previous location when navigated via Link/button
  const background = location;
  return (
    <div className="dashboard-container">
        <AntHeader className="header-dashboard">
            <Header />
        </AntHeader>
        <Layout className="layout-dashboard">
          <Sider className="sider-dashboard">
            <h1>Punblished bolgs</h1>
            
          </Sider>
          <Content className="content-post-dashboard">

          </Content>
        </Layout>
        
    </div>
  );
};

export default Dashboard;
