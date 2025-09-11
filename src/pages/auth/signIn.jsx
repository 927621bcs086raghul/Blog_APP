import React, {  useEffect } from 'react';
import { Button, Checkbox, Flex, Form, Input, message } from 'antd';
import promoteimg from '../../assets/signup_promote.png';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import '../../styles/auth/signUp.css';
import { loginRequest,clearError } from '../../redux/auth/slice';
import 'antd/dist/reset.css';
const SignIn = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const { error, loading ,user} = useSelector(state => state.auth);

  useEffect(() => {
    if (error) {
      message.error(error); 
      dispatch(clearError());
    }
  }, [error,dispatch]);

  const onFinish = (values) => {
    dispatch(loginRequest({ ...values, }));
  };

  useEffect(() => {
    console.log(localStorage.getItem("token"))
    if (localStorage.getItem("token")) {
      navigate("/dashboard");
    }
  }, [user,navigate]);

  return (
    <div className='sign-up'>
      <div className='signup-form'>
        <h2>Sign in to your account</h2>
        <Form
          form={form}
          name="signin"
          onFinish={onFinish}
          
          
        >
          <Form.Item
            name="email"
            rules={[
              { required: true, message: 'Please enter your email!' },
              { type: 'email', message: 'Please enter a valid email!' }
            ]}
          >
            <Input placeholder="Email" type="email" autoComplete="username" />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Please enter your password!' },
                { min: 7, message: "Password must be at least 7 characters!" }
            ]}
          >
            <Input.Password placeholder='Password' autoComplete="current-password"/>
          </Form.Item>

          <Flex justify="space-between" align="center">
            <Checkbox><p>save password</p></Checkbox>
            <p><span>Forgot Password</span></p>
          </Flex>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading}>
              {"Sign in"}
            </Button>
          </Form.Item>
          <p>
            Don't have an account?  
            <span 
              className='login-navigate' 
              onClick={() => navigate("/signup")}
            >
              {" Sign up"}
            </span>
          </p>
        </Form>
      </div>

      <div className='image-class'>
        <img src={promoteimg} alt="promote" className='image' />
      </div>
    </div>
  );
};

export default SignIn;
