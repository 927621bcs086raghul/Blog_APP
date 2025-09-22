import React, { useState, useEffect, useRef } from "react";
import { Form, Input, Button } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
  createPostRequest,
  fetchPostsRequest,
  createPostModalCancel,
} from "../../redux/PostAuth/slice";
import { Upload, message } from "antd";

const CreatePost = () => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.posts);
  const modalRef = useRef(null);

  // Configure message to render inside modal
  const [messageApi, contextHolder] = message.useMessage({
    getContainer: () => modalRef.current || document.body,
    top: '22%',
    duration: 3,
    maxCount: 1,
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [fileName, setFileName] = useState("");

  // File size validation function
  const validateFileSize = (file) => {
    const maxSize = 2 * 1024 * 1024; // 2MB in bytes
    if (file.size > maxSize) {
      messageApi.error('File size must be less than 2MB!');
      return false;
    }
    return true;
  };

  const onFinish = (values) => {
    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("title", values.title);
    formData.append("content", values.content);
    dispatch(createPostRequest(formData));
    dispatch(fetchPostsRequest({ page: 1, size: 25, search: "" }));
  };

  useEffect(() => {
    if (!loading && !error) {
      form.resetFields();
      setSelectedFile(null);
      setFileName("");
    }
  }, [loading, error, form]);

  useEffect(() => {
    if (error) {
      const errorMsg = error?.response?.data?.message || "Failed to create posts";
      messageApi.error(errorMsg);
    }
  }, [error, messageApi]);

  return (
    <div ref={modalRef} style={{ position: "relative" }}>
      {contextHolder}
      <div className="profile-head">
        <p>Create Post</p>
        <CloseOutlined onClick={() => dispatch(createPostModalCancel())} />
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
          <Input className="input-field" />
        </Form.Item>

        <Form.Item
          className="file-view-post"
          label="Cover image"
          name="file"
          rules={[{ required: true, message: "Please upload a file!" }]}
        >
          <Input
            readOnly
            value={selectedFile ? fileName : ""}
            addonAfter={
              <Upload
                showUploadList={false}
                beforeUpload={(file) => {
                  // Validate file size before setting
                  if (!validateFileSize(file)) {
                    return false;
                  }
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
            beforeUpload={(file) => {
              // Validate file size for drag & drop uploads too
              return validateFileSize(file);
            }}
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
  );
};

export default CreatePost;
