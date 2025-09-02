import React from "react";
import { Modal, Form, Input, Button } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { createPostRequest,fetchPostsRequest } from "../../redux/PostAuth/slice";

const CreatePost = ({ isModalOpen, handleCancel }) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const {posts, loading } = useSelector((state) => state.posts); 
 
  const onFinish = (values) => {
    const formData = new FormData();
    formData.append("file", values.file); 
    formData.append("title", values.title);
    formData.append("content", values.content);
    dispatch(createPostRequest(formData));
    dispatch(fetchPostsRequest({ page: 1, size: 25, search: "" }));
  form.resetFields();
    form.resetFields();
    handleCancel();
  };

  return (
    <div>
      <div className="profile-head">
        <p>Create Post</p>
        <CloseOutlined onClick={handleCancel} />
      </div>

      <Form
        form={form}
        name="createPost"
        className="profile-form"
        layout="vertical"
        onFinish={onFinish}
      >
        
        <Form.Item
          label="Blog title"
          name="title"
          className="profile-form-item"
          rules={[{ required: true, message: "Please enter a title!" }]}
        >
          <Input className="input-field"  />
        </Form.Item>
        <Form.Item
          label="Choose image"
          name="file"
          
          rules={[{ required: true, message: "Please upload a file!" }]}
          getValueFromEvent={(e) => {
            if ( e?.target?.files?.length > 0) {
              return e.target.files[0];
            }
            return null;
          }}
        >
          <div className="file-input-wrapper">
            <span className="file-name">
               {form.getFieldValue("file")?.name || ""}
            </span>
            <label className="choose-btn">
              Choose File
              <input
                type="file"
                
                accept="*/*"
                hidden
                onChange={(e) => {
                  form.setFieldsValue({ file: e.target.files[0] });
                }}
              />
            </label>
          </div>
        </Form.Item>
        
        <Form.Item
          label="Content"
          name="content"
          className="profile-form-item"
          rules={[{ required: true, message: "Please enter post content!" }]}
        >
          <Input.TextArea
            rows={4}
            className="input-field"
           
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
            
    </div>
  );
};

export default CreatePost;
