import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import '../../styles/auth/profileUpdate.css';
import { Form, Input, Button, message, Upload } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { profileUpdateRequest } from '../../redux/auth/slice';
import { useNavigate } from 'react-router-dom';

const ProfileUpdate = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const onFinish = (values) => {
    const formData = new FormData();
    formData.append("first_name", values.first_name);
    formData.append("last_name", values.last_name);

    if (values.img_url) {
      console.log(values.img_url)
        formData.append("file", file);  
    }
    dispatch(profileUpdateRequest(formData));
    
      const newUser = {
        ...user,
        first_name: values.first_name,
        last_name:values.last_name,
        img_url: file,
      };

    localStorage.setItem("user", JSON.stringify(newUser));
    navigate('/dashboard');
  };

  const handleCancel = () => {
    navigate('/dashboard');
  };

  return (
    <div className='profile-update overlay'>
      <div className='profile-update'>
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
          first_name: user.first_name,
          last_name: user.last_name,
          img_url: user.img_url,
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
          name="file"
          label="Profile Picture"
          className="profile-form-item"
        >
          <div id="profileUpdate_img_url" className="input-field">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files[0])}
              style={{
                display: "none",
              }}
              id="file"
            />
            <label htmlFor="file" className="ant-btn">
              Choose File
            </label>
            {file && <span style={{ marginLeft: 10 }}>{file.name}</span>}
          </div>
        </Form.Item>

          <div className="form-buttons">
            <Button type='default' onClick={handleCancel} className='cancel-button'>Cancel</Button>
            <Button type="primary" htmlType="submit" loading={loading}>
              Submit
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default ProfileUpdate;
