import React, { useEffect } from "react";
import { Button, Flex, Form, Input, message } from "antd";
import promoteimg from "../../assets/signup_promote.png";
import { useDispatch, useSelector } from "react-redux";
import "../../styles/auth/signUp.css";
import { registerRequest, clearError } from "../../redux/auth/slice";
import { useNavigate } from "react-router-dom";
import "../../styles/auth/signUp.css";

const SignUp = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { error, loading,user } = useSelector((state) => state.auth);
  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);
  const onFinish = (values) => {
    // Remove password_confirmation before sending to backend
    const { password_confirmation, ...payload } = values;
    dispatch(registerRequest({ ...payload }));
  };
  useEffect(() => {
    console.log(localStorage.getItem("token"))
    if (localStorage.getItem("token")) {
    navigate("/dashboard"); 
    }
  }, [user,navigate]);

  return (
    <div className="sign-up">
      <div className="signup-form">
        <h2>Sign up for an account</h2>
        <Form name="signup" onFinish={onFinish}>
          <Flex gap="20px">
            <Form.Item
              name="first_name"
              rules={[{ required: true, message: "Please enter your first name!" }]}
            >
              <Input placeholder="First Name" />
            </Form.Item>
            <Form.Item
              name="last_name"
              rules={[{ required: true, message: "Please enter your last name!" }]}
            >
              <Input placeholder="Last Name" />
            </Form.Item>
          </Flex>

          <Form.Item
            name="email"
            rules={[
              { required: true, message: "Please enter your email!" },
              { type: "email", message: "Please enter a valid email!" },
            ]}
          >
            <Input placeholder="Email" type="email" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              { required: true, message: "Please enter your password!" },
              { min: 7, message: "Password must be at least 7 characters!" },
            ]}
          >
            <Input.Password placeholder="Password" />
          </Form.Item>

          <Form.Item
            name="password_confirmation"
            dependencies={["password"]}
            rules={[
              { required: true, message: "Please confirm your password!" },
              { min: 7, message: "Password must be at least 7 characters!" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("Passwords do not match!"));
                },
              }),
            ]}
          >
            <Input.Password placeholder="Confirm Password" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading}>
              Sign up
            </Button>
          </Form.Item>
          <p>
            Already have an account?
            <span
              className="login-navigate"
              onClick={() => navigate("/signin")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") navigate("/signin");
              }}
              tabIndex={0}
              role="button"
            >
              {" Sign in"}
            </span>
          </p>
        </Form>
      </div>
      <div className="image-class">
        <img src={promoteimg} alt="promote" className="image" />
      </div>
    </div>
  );
};

export default SignUp;
