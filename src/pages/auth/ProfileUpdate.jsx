import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import '../../styles/postAuth/profileUpdate.css';
import { Form, Input, Button, message, Upload } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { profileUpdateRequest, } from '../../redux/auth/slice';
import { useNavigate } from 'react-router-dom';

const ProfileUpdate = () => {
  const dispatch = useDispatch();

  // const user = JSON.parse(localStorage.getItem("user")) || {};
  
  const { loading,user } = useSelector((state) => state.auth);
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
  
  const onFinish = (values) => {
    const formData = new FormData();
    formData.append("first_name", values.first_name);
    formData.append("last_name", values.last_name);

    if (values.img_url) {
        formData.append("file", file);  
    }
    dispatch(profileUpdateRequest(formData));

    navigate('/dashboard');
  };

  const handleCancel = () => {
    navigate('/dashboard');
  };
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      // Update the form's internal state with the file object.
      debugger
      console.log(file)
      setSelectedFile(file);
      form.setFieldsValue({ file: file.name });
      // Update the local state with the file's name for display purposes.
      setFileName(file.name);
    }
  };
  return (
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
  );
};

export default ProfileUpdate;
