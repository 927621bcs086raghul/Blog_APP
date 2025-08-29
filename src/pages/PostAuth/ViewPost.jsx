import { Avatar, Button, Flex, Typography, Form, Modal, Input } from "antd";
import React, { useEffect, useState } from "react";
import "../../styles/postAuth/postView.css";
import { useDispatch, useSelector } from "react-redux";
import {
  deletePostRequest,
  fetchPostByIdRequest,
  UpdatePostRequest,
  togglePublishByIdRequest,
} from "../../redux/PostAuth/slice";
import { useNavigate, useParams } from "react-router-dom";

import { CloseOutlined, LeftOutlined } from "@ant-design/icons";
import { updatePostById } from "../../redux/PostAuth/utils";

const ViewPost = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showButton,setShowButton]=useState(false)
  const { Paragraph } = Typography;
  const { posts, loading } = useSelector((state) => state.posts);
  const {user} =useSelector((state)=> state.auth);
  
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchPostByIdRequest({ postId: id , }));
  }, [dispatch, id]);
  const handleDelete = () => {
    dispatch(deletePostRequest({ postId: posts.id }));
    navigate("/posts");
  };
  const handleEdit = () => {
    setIsModalOpen(true);
  };
   useEffect(() => {
    if (user?.id && posts?.author?.id && user.id === posts.author.id) {
      setShowButton(true);
    } 

  }, [user, posts]);
  const onFinish = (values) => {
    const formData = new FormData();
    formData.append("file", values.file);
    formData.append("title", values.title);
    formData.append("content", values.content);

    dispatch(UpdatePostRequest({ postId: posts.id, data: formData }));
    if (!loading) {
      
      setIsModalOpen(false);
    }
  };
  return (
    <div className="view-post">
      <div className="view-post-detail">
        <Flex justify="space-between">
          <Button
            color="default"
            variant="filled"
            className="back-nav"
            icon={<LeftOutlined />}
            onClick={() => navigate("/posts")}
          >
            Back
          </Button>

          <Flex gap="20px" justify="center" align="center">
            {posts && user && posts.author?.id === user.id && (
          <>
            <Button
              type="primary"
              danger
              onClick={
                handleDelete
              }
            >
              Delete
            </Button>
            <Button type="primary" onClick={handleEdit}>
              Edit
            </Button>
            <Button
              type="primary"
              onClick={() => {
                dispatch(
                  togglePublishByIdRequest({
                    postId: posts?.id,
                    isPublished: posts?.is_published,
                  })
                );
              }}
            >
              {posts?.is_published ? "UnPublish" : "Publish"}
            </Button>
          </>
              )}
          </Flex>
        </Flex>
        <Flex vertical className="post-details" gap={"10px"}>
          <Avatar src={posts?.img_url} alt={posts?.title}></Avatar>
          <h2>{posts?.title}</h2>
          <Paragraph>{posts?.content}</Paragraph>
        </Flex>
      </div>
      <Modal open={isModalOpen} footer={null} closable={false} centered>
        <div>
          <div className="profile-head">
            <p>Update Post</p>
            <CloseOutlined onClick={() => setIsModalOpen(false)} />
          </div>

          <Form
            form={form}
            name="createPost"
            className="profile-form"
            layout="vertical"
            onFinish={onFinish}
            initialValues={{ title: posts?.title, content: posts?.content }}
          >
            <Form.Item
              label="title"
              name="title"
              className="profile-form-item"
              rules={[{ required: true, message: "Please enter a title!" }]}
            >
              <Input className="input-field" />
            </Form.Item>
            <Form.Item
              label="Choose image"
              name="file"
              rules={[{ required: true, message: "Please upload a file!" }]}
              getValueFromEvent={(e) => {
                if (
                  e &&
                  e.target &&
                  e.target.files &&
                  e.target.files.length > 0
                ) {
                  return e.target.files[0];
                }
                return null;
              }}
            >
              <div className="file-input-wrapper">
                <span className="file-name">
                  {form.getFieldValue("file")
                    ? form.getFieldValue("file").name
                    : ""}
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
              rules={[
                { required: true, message: "Please enter post content!" },
              ]}
            >
              <Input.TextArea rows={4} className="input-field" />
            </Form.Item>

            <div className="form-buttons">
              <Button
                type="default"
                onClick={() => setIsModalOpen(false)}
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
      </Modal>
    </div>
  );
};

export default ViewPost;
