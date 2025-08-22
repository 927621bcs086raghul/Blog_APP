import React, { useEffect, useState } from 'react';
import Logo from '../../assets/Logo.svg';
import { Avatar, Button, Flex, message } from 'antd';
import '../../styles/dashboard/Header.css';
import profile from '../../assets/profile.webp';
import logout from '../../assets/logout.webp';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { clearError, logoutRequest } from '../../redux/auth/slice';
import { Layout, Menu } from 'antd';
import { UserOutlined } from '@ant-design/icons';
const { Header: AntHeader, Content } = Layout;

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { error } = useSelector(state => state.auth);
  const storedUser = localStorage.getItem('user');
  const user = storedUser ? JSON.parse(storedUser) : null;

  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleLogout = () => {
    dispatch(logoutRequest({ navigate }));
  };

  const handleProfileUpdate = () => {
    navigate('/profile', { state: { background: location } });
  };

  const menuItems = [
    { key: 'dashboard', label: 'Dashboard' },
    { key: 'posts', label: 'Posts' },
  ];

  return (
    <Layout>
      <AntHeader
      className='ant-header'
      >
          <Flex align='center' gap={"40px"}>
          <img src={Logo} alt="logo" />
          <Menu
            mode="horizontal"
            defaultSelectedKeys={['dashboard']}
            items={menuItems}
            className='navigat'
            style={{ borderBottom: 'none' }}
            onClick={({ key }) => navigate(key === 'dashboard' ? '/dashboard' : '/posts')}
          />
          </Flex>

        {/* Right: Profile Avatar */}
        <div className="profile-container">
          <Avatar
            className="profile-button"
            src={user?.imageUrl || null}
            style={{ backgroundColor: '#485a41ff', color: '#f4ffefff', cursor: 'pointer' }}
          >
            {user?.first_name?.charAt(0)?.toUpperCase() || <UserOutlined />}
          </Avatar>
          <div className="dropdown-menu">
            <div className="dropdown-items"></div>
            <div className="profile-btn" onClick={handleProfileUpdate}>
              <img src={profile} alt="" className="profile-update-nav" />
              <p>Profile</p>
            </div>
            <div className="logout-btn" onClick={handleLogout}>
              <img src={logout} alt="" className="logout-img" />
              <p>Logout</p>
            </div>
          </div>
        </div>
      </AntHeader>
    </Layout>
  );
};

export default Header;
