import React from 'react';
import { Button, Flex, Form, Input, message } from 'antd';
import promoteimg from '../../assets/signup_promote.png';
import { registerUser } from "../../redux/auth/utils";
import { useNavigate } from 'react-router-dom';
import '../../styles/auth/signUp.css';

const SignUp = () => {
    const navigate = useNavigate();
  const onFinish = async (values) => {
    try {
      const response = await registerUser(values);
      console.log("Signup success:", response.data);

      localStorage.setItem("token", response.data.data.token);
      
      message.success("User registered successfully!");
      navigate("/dashboard"); 
    } catch (error) {
      console.error("Signup failed:", error.response?.data || error.message);
      message.error(error.response?.data?.message || "Signup failed!");
    }
  };


  return (
    <div className='sign-up'>
      <div className='signup-form'>
        <h2>Sign up for an account</h2>
        <Form
          name="signup"
          onFinish={onFinish}
        >
          <Flex gap="20px">
            <Form.Item
              name="first_name"
              rules={[{ required: true, message: 'Please input your first name!' }]}
            >
              <Input placeholder='First Name'/>
            </Form.Item>
            <Form.Item
              name="last_name"
              rules={[{ required: true, message: 'Please input your last name!' }]}
            >
              <Input placeholder='Last Name'/>
            </Form.Item>
          </Flex>

          <Form.Item
            name="email"
            rules={[
              { required: true, message: 'Please input your email!' },
              { type: 'email', message: 'Please enter a valid email!' }
            ]}
          >
            <Input placeholder="Email" type="email" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input.Password placeholder='Password'/>
          </Form.Item>

          <Form.Item
            name="password_confirmation"
            dependencies={['password']}
            rules={[
              { required: true, message: 'Please confirm your password!' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Passwords do not match!'));
                },
              }),
            ]}
          >
            <Input.Password placeholder='Confirm Password'/>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              Sign up
            </Button>
          </Form.Item>
          <p>
      Already have an account? 
                       <span 
                       className='login-navigate' 
                       onClick={() => navigate("/signin")}
                       >
              Sign in</span></p>
        </Form>
      </div>
      <div className='image-class'>
        <img src={promoteimg} alt="promote" className='image' />
      </div>
    </div>
  );
};

export default SignUp;
