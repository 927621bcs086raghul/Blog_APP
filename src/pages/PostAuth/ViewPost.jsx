import {
  Button,
  Flex,
  Typography,
  Form,
  Modal,
  Input,
  Skeleton,
  Image,
  Popconfirm,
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
import { getProfileDetails } from "../../redux/auth/slice";
import { useNavigate, useParams } from "react-router-dom";

import { CloseOutlined } from "@ant-design/icons";

const ViewPost = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { Paragraph } = Typography;
  const { posts, loading, createPosts} = useSelector((state) => state.posts);
  const { user } = useSelector((state) => state.auth);
  const [fileName, setFileName] = useState(posts?.img_url);
  const [form] = Form.useForm();
  const [selectedFile, setSelectedFile] = useState(null);
  useEffect(() => {
    if (!/^\d+$/.test(id)) {
      navigate("/posts"); // redirect if invalid
      return;
    }
    dispatch(fetchPostByIdRequest({ postId: id }));

  }, [dispatch, id,navigate]);
  
  useEffect(() => {
    if(!user){
      dispatch(getProfileDetails());
    }
  }, [user,dispatch]);
  


  const handleDelete = () => {
    dispatch(deletePostRequest({ postId: posts.id }));
    navigate("/posts");
  };
  const handleEdit = () => {
    setFileName(posts?.img_url);
    dispatch(createPostModal());
  };

  const onFinish = (values) => {
    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("title", values.title);
    formData.append("content", values.content);

    dispatch(UpdatePostRequest({ postId: posts.id, data: formData }));
  };
  const authorId = typeof posts.author === "string" ? posts.author : posts.author?.id;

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
              onClick={() => navigate("/posts")}
            >
              {"< Back"}
            </Button>

            <Flex gap="20px" justify="center" align="center">
              {posts && user && authorId === user?.id && (
                <>
                  {!posts?.is_published &&<Popconfirm
                    title="Are you sure you want to delete this post?"
                    okText="Yes"
                    cancelText="No"
                    onConfirm={handleDelete} // function to actually delete
                  >
                    <Button type="primary" danger>
                      Delete
                    </Button>
                  </Popconfirm>}
                  {!posts?.is_published  &&<Button type="primary" onClick={handleEdit}>
                    Edit
                  </Button>}
                  <Button
                    type="primary"
                    onClick={() => {
                      dispatch(
                        togglePublishByIdRequest({
                          postId: posts?.id,
                          isPublished: posts?.is_published,
                        }),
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
                  if (fileName) {
                    window.open(fileName, "_blank"); // open link in new tab
                  }
                }}
                addonAfter={
                  <Upload
                    showUploadList={false}
                    beforeUpload={(file) => {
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
                          uid: "-1",
                          name: fileName,
                          status: "done",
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
                onPreview={(file) => {
                  window.open(file.url || "", "_blank");
                }}
                onRemove={() => {
                  setSelectedFile(null);
                  setFileName("");
                  form.setFieldsValue({ file: undefined });
                }}
                accept="image/*"
                style={{ display: selectedFile ? "block" : "none" }}
                beforeUpload={() => false} // Prevent auto upload
              />
            </Form.Item>

            <Form.Item
              label="Content"
              name="content"
              className="profile-form-item"
              rules={[{ required: true, message: "Please enter post content!" }]}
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
