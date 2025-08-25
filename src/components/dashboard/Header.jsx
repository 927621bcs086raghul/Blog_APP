import React, { useEffect, useState } from 'react';
import Logo from '../../assets/Logo.svg';
import { Avatar, Button, Flex, message, Modal, Form, Input, Upload, Dropdown, PageHeader } from 'antd';
import '../../styles/dashboard/Header.css';
import profile from '../../assets/profile.webp';
import logout from '../../assets/logout.webp';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { clearError, logoutRequest, profileUpdateRequest, clearLoading, getProfileDetails } from '../../redux/auth/slice';
import { Layout, Menu } from 'antd';
import { CloseOutlined, UserOutlined } from '@ant-design/icons';
const { Header: AntHeader, Content } = Layout;


const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { error, loading, userProfile, user } = useSelector(state => state.auth);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const storedUser = localStorage.getItem('user');
  const users = storedUser ? JSON.parse(storedUser) : null;
  console.log(users)
  // const user = JSON.parse(localStorage.getItem("user")) || {};
  console.log(user)
  const [headerMenu, setHeaderMenu] = useState(
    location.pathname.includes("posts") ? "posts" : "dashboard"
  );

  useEffect(() => {
    if (location.pathname.includes("posts")) {
      setHeaderMenu("posts");
    } else {
      setHeaderMenu("dashboard");
    }
  }, [location.pathname]);
  useEffect(() => {
    dispatch(getProfileDetails())
  }, []);
  useEffect(() => {
    if (!loading) {
      setIsModalOpen(false);
      dispatch(clearLoading());
    }
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
  }, [error, loading, dispatch]);

  const handleLogout = () => {
    dispatch(logoutRequest({ navigate }));
  };

  const handleProfileUpdate = () => {
    setIsModalOpen(true)

  };

  const menuItems = [
    { key: 'dashboard', label: 'Dashboard', className: "dashboard-button" },
    { key: 'posts', label: 'Posts' },
  ];

  const onFinish = (values) => {
    const formData = new FormData();
    formData.append("first_name", values.first_name);
    formData.append("last_name", values.last_name);

    if (values.file) {
      formData.append("file", values.file);
    }
    dispatch(profileUpdateRequest(formData));

    console.log("Payload:", values); // should show file: File {}
    console.log("FormData file:", values.file); // should show File



  };


  const handleCancel = () => {
    setIsModalOpen(false);
  };


  const dropdownItems = [
    {
      key: 'profile',
      label: (
        <div onClick={handleProfileUpdate}>
          <img src={profile} alt="" className="profile-update-nav" />
          <span>Profile</span>
        </div>
      ),
    },
    {
      key: 'logout',
      label: (
        <div onClick={handleLogout}>
          <img src={logout} alt="" className="logout-img" />
          <span>Logout</span>
        </div>
      ),
    },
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
            selectedKeys={[headerMenu]}
            items={menuItems}
            className='navigat'
            onClick={({ key }) => {
              setHeaderMenu(key)
              navigate(key === 'dashboard' ? '/dashboard' : '/posts')
            }}
          />

        </Flex>
        <Modal
          open={isModalOpen}
          footer={null}
          closable={false}
          centered
        >
          <div className="profile-head">
            <p>Profile</p>
            <CloseOutlined onClick={handleCancel} />
          </div>
          <Form
            form={form}
            name="profileUpdate"
            className="profile-form"
            layout='vertical'
            onFinish={onFinish}
            initialValues={{
              first_name: user?.first_name,
              last_name: user?.last_name,
              img_url: user?.img_url,
            }}
          >
            <Form.Item
              label="First Name"
              name="first_name"
              className="profile-form-item"
              rules={[{ required: true, message: 'Please enter your firstname!' }]}
            >
              <Input className='input-field' />
            </Form.Item>

            <Form.Item
              label="Last Name"
              name="last_name"
              className="profile-form-item"
              rules={[{ required: true, message: 'Please enter your last name' }]}
            >
              <Input className='input-field' />
            </Form.Item>

            <Form.Item
              label="Profile Image"
              rules={[{ required: true, message: 'Please insert your profile image' }]}
              name="file"
              getValueFromEvent={(e) => {
                if (e && e.target && e.target.files && e.target.files.length > 0) {
                  return e.target.files[0];
                }
                return null;
              }}
            >
              <div className="file-input-wrapper">
                <span className="file-name">
                  {form.getFieldValue("file") ? form.getFieldValue("file").name : "No file chosen"}
                </span>
                <label className="choose-btn">
                  Choose Image
                  <input type="file" accept="image/*" hidden onChange={(e) => {
                    form.setFieldsValue({ file: e.target.files[0] });
                  }} />
                </label>
              </div>
            </Form.Item>
            <div className="form-buttons">
              <Button type='default' onClick={handleCancel} className='cancel-button'>Cancel</Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                Submit
              </Button>
            </div>
          </Form>
        </Modal>
        {/* Right: Profile Avatar */}
        {console.log({ user, userProfile, url: userProfile?.img_url })}
        <Dropdown menu={{ items: dropdownItems }} trigger={['hover']} arrow={{ pointAtCenter: true }} >
          <Avatar
            className="profile-button"
            src={user?.img_url} // fallback to default
          // src="https://mt-react-training.s3.ap-south-1.amazonaws.com/images/user/57/1756136241099_WhatsApp%20Image%202025-08-21%20at%2021.32.56.jpeg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=AKIAYZLC5I55ZIPIXLDC%2F20250825%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20250825T153722Z&X-Amz-Expires=300&X-Amz-Signature=ce0d64b7569068e1ca10299c38168da14e638359647307b91d0788cff9effa47&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject"

          >
            {/* {user?.first_name?.charAt(0)?.toUpperCase() || <UserOutlined />} */}
          </Avatar>
        </Dropdown>
      </AntHeader>
    </Layout>
  );
};

export default Header;