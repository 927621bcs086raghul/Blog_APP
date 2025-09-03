import React, { useEffect, useState } from "react";
import Logo from "../../assets/Logo.svg";
import {
  Avatar,
  Button,
  Flex,
  message,
  Modal,
  Form,
  Input,
  Upload,
  Dropdown,
  PageHeader,
} from "antd";
import "../../styles/dashboard/Header.css";
import profile from "../../assets/profile.webp";
import logout from "../../assets/logout.webp";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import {
  clearError,
  logoutRequest,
  profileUpdateRequest,
  clearLoading,
  getProfileDetails,
} from "../../redux/auth/slice";
import { Layout, Menu } from "antd";
import { CloseOutlined, UserOutlined } from "@ant-design/icons";
const { Header: AntHeader, Content } = Layout;

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { error, loading, userProfile, user } = useSelector(
    (state) => state.auth
  );
  console.log("userprofile", userProfile);
  // const user = JSON.parse(localStorage.getItem("user")) || {};
  console.log(user);
  const profileimage =
    user?.img_url || user?.data?.img_url || userProfile?.img_url;
  console.log(profileimage);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileName, setFileName] = useState("");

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
    dispatch(getProfileDetails());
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
    setIsModalOpen(true);
  };

  const menuItems = [
    { key: "dashboard", label: "Dashboard", className: "dashboard-button" },
    { key: "posts", label: "Posts" },
  ];

  const onFinish = (values) => {
    const formData = new FormData();
    formData.append("first_name", values.first_name);
    formData.append("last_name", values.last_name);

    if (values.file) {
      formData.append("file", selectedFile);
    }
    dispatch(profileUpdateRequest(formData));
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const dropdownItems = [
    {
      key: "profile",
      label: (
        <div onClick={handleProfileUpdate}>
          <img src={profile} alt="" className="profile-update-nav" />
          <span>Profile</span>
        </div>
      ),
    },
    {
      key: "logout",
      label: (
        <div onClick={handleLogout}>
          <img src={logout} alt="" className="logout-img" />
          <span>Logout</span>
        </div>
      ),
    },
  ];
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      // Update the form's internal state with the file object.
      debugger;
      console.log(file);
      setSelectedFile(file);
      form.setFieldsValue({ file: file.name });
      // Update the local state with the file's name for display purposes.
      setFileName(file.name);
    }
  };
  console.log("user", user);
  console.log("userimage", user?.img_url);

  return (
    <Layout>
      <AntHeader className="ant-header">
        <Flex align="center" gap={"40px"}>
          <img src={Logo} alt="logo" />
          <Menu
            mode="horizontal"
            selectedKeys={[headerMenu]}
            items={menuItems}
            className="navigat"
            onClick={({ key }) => {
              setHeaderMenu(key);
              navigate(key === "dashboard" ? "/dashboard" : "/posts");
            }}
          />
        </Flex>
        <Modal open={isModalOpen} footer={null} closable={false} centered>
          <div className="profile-head">
            <p>Profile</p>
            <CloseOutlined onClick={handleCancel} />
          </div>
          <Form
            form={form}
            name="profileUpdate"
            className="profile-form"
            layout="vertical"
            onFinish={onFinish}
            initialValues={{
              first_name: user?.first_name,
              last_name: user?.last_name,
              file: user?.img_url,
            }}
          >
            <Form.Item
              label="First Name"
              name="first_name"
              className="profile-form-item"
              rules={[
                { required: true, message: "Please enter your firstname!" },
              ]}
            >
              <Input className="input-field" />
            </Form.Item>

            <Form.Item
              label="Last Name"
              name="last_name"
              className="profile-form-item"
              rules={[
                { required: true, message: "Please enter your last name" },
              ]}
            >
              <Input className="input-field" />
            </Form.Item>

            <Form.Item
              className="file-view-post"
              label="Choose image"
              name="file"
              rules={[{ required: true, message: "Please upload a file!" }]}
            >
              <Input
                readOnly
                value={fileName}
                addonAfter={
                  <label htmlFor="file-upload" className="upload-label">
                    Choose Image
                    <input
                      id="file-upload"
                      type="file"
                      hidden
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                  </label>
                }
              />
            </Form.Item>
            <div className="form-buttons">
              <Button
                type="default"
                onClick={handleCancel}
                className="cancel-button"
              >
                Cancel
              </Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                Submit
              </Button>
            </div>
          </Form>
        </Modal>
        <Dropdown
          menu={{ items: dropdownItems }}
          trigger={["hover"]}
          arrow={{ pointAtCenter: true }}
        >
          <Avatar
            className="profile-button"
            src={profileimage} // fallback to default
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
