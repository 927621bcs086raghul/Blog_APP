import {
  Avatar,
  Button,
  Flex,
  Typography,
  Form,
  Modal,
  Input,
  Skeleton,
  Image,
  Upload,
} from "antd";
import React, { useEffect, useState } from "react";
import "../../styles/postAuth/postView.css";
import { useDispatch, useSelector } from "react-redux";
import {
  deletePostRequest,
  fetchPostByIdRequest,
  UpdatePostRequest,
  togglePublishByIdRequest,
  createPostModal,
  createPostModalCancel,
} from "../../redux/PostAuth/slice";
import { useNavigate, useParams } from "react-router-dom";

import { CloseOutlined, LeftOutlined } from "@ant-design/icons";
import { updatePostById } from "../../redux/PostAuth/utils";

const ViewPost = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showButton, setShowButton] = useState(false);
  const { Paragraph } = Typography;
  const { posts, loading, singlePost, createPosts } = useSelector(
    (state) => state.posts
  );
  const { user } = useSelector((state) => state.auth);
  const [fileName, setFileName] = useState(posts?.img_url);
  // // const {user} =useSelector((state)=> state.auth);
  // const user = localStorage.getItem("user")
  // ? JSON.parse(localStorage.getItem("user"))
  // : null;
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  useEffect(() => {
    dispatch(fetchPostByIdRequest({ postId: id }));
  }, [dispatch, id]);
  const handleDelete = () => {
    dispatch(deletePostRequest({ postId: posts.id }));
    navigate("/posts");
  };
  const handleEdit = () => {
    dispatch(createPostModal());
  };
  useEffect(() => {
    console.log("user", user);
    console.log("posts", posts);
    console.log("posts author id", posts?.author?.id);
    console.log("user id", user?.id);
    if (
      user?.data?.id &&
      posts?.author?.id &&
      user?.data?.id?.toString() === posts.author.id?.toString()
    ) {
      setShowButton(true);
    }
  }, [user, posts]);
  const onFinish = (values) => {
    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("title", values.title);
    formData.append("content", values.content);

    dispatch(UpdatePostRequest({ postId: posts.id, data: formData }));
  };
  const authorId =
    typeof posts.author === "string" ? posts.author : posts.author?.id;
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
  return (
    <div className="view-post">
      <div className="view-post-detail">
        <Skeleton
          avatar={{ size: 64, shape: "circle" }}
          paragraph={{ rows: 3 }}
          title
          loading={loading}
          active
        >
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
              {posts && user && authorId === user?.id && (
                <>
                  <Button type="primary" danger onClick={handleDelete}>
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
            <Image
              src={posts?.img_url}
              alt={posts?.title} // optional placeholder if image fails
            />
            <h2>{posts?.title}</h2>
            <Paragraph>{posts?.content}</Paragraph>
          </Flex>
        </Skeleton>
      </div>
      <Modal open={createPosts} footer={null} closable={false} centered>
        <div>
          <div className="profile-head">
            <p>Update Post</p>
            <CloseOutlined onClick={() => dispatch(createPostModalCancel())} />
          </div>

          <Form
            form={form}
            name="createPost"
            className="profile-form"
            layout="vertical"
            onFinish={onFinish}
            initialValues={{
              title: posts?.title,
              content: posts?.content,
              file: posts?.img_url,
            }}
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
          className="file-view-post"
          label="Choose image"
          name="file"
          rules={[{ required: true, message: "Please upload a file!" }]}
        >
          {/* Input with upload button */}
          <Input
            readOnly
            value={fileName}
                  onClick={() => {
        if (posts?.img_url) {
          window.open(fileName, "_blank"); // open link in new tab
        }
      }}
            addonAfter={
              <Upload
                showUploadList={false}
                beforeUpload={file => {
                  setSelectedFile(file);
                  setFileName(file.name);
                  form.setFieldsValue({ file: file });
                  return false; // Prevent auto upload
                }}
                accept="image/*"
              >
                <span className="upload-label" style={{ cursor: "pointer" }}>
                  Choose Image
                </span>
              </Upload>
            }
          />
          {/* Show upload list below input if a file is selected */}
          <Upload
            fileList={
              selectedFile
                ? [
                    {
                      uid: '-1',
                      name: fileName,
                      status: 'done',
                      url: URL.createObjectURL(selectedFile),
                    },
                  ]
                : []
            }
            showUploadList={{
              showPreviewIcon: true,
              showRemoveIcon: true,
              showDownloadIcon: false,
            }}
            onPreview={file => {
              window.open(file.url || '', '_blank');
            }}
            onRemove={() => {
              setSelectedFile(null);
              setFileName('');
              form.setFieldsValue({ file: undefined });
            }}
            accept="image/*"
            style={{ display: selectedFile ? 'block' : 'none' }}
            beforeUpload={() => false} // Prevent auto upload
          />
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
                onClick={() => dispatch(createPostModalCancel())}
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
