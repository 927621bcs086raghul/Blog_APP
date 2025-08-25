
import {  useLocation, useNavigate } from "react-router-dom";
import Header from "../../components/dashboard/Header";
import '../../styles/dashboard/index.css';
import { Layout,Input } from "antd";
const {Header:AntHeader,Sider,Content} =Layout;
const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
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
