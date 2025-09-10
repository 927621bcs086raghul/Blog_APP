import React,{useState,useEffect} from "react";
import {  Form, Input, Button } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { createPostRequest,fetchPostsRequest ,createPostModalCancel} from "../../redux/PostAuth/slice";
import { Upload } from "antd";

const CreatePost = ({ isModalOpen, handleCancel }) => {
  const [form] = Form.useForm();

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.posts); 
  const [selectedFile, setSelectedFile] = useState(null);
  const[fileName,setFileName]= useState("");
    
  
  const onFinish = (values) => {
    const formData = new FormData();
    formData.append("file", selectedFile); 
    formData.append("title", values.title);
    formData.append("content", values.content);
    dispatch(createPostRequest(formData));
    dispatch(fetchPostsRequest({ page: 1, size: 25, search: "" }));
  };
    useEffect(() => {
    if (!loading) {
      form.resetFields();
      setSelectedFile(null);
      setFileName("");
    }
  }, [loading, form]);

  return (
    <div>
      <div className="profile-head">
        <p>Create Post</p>
        <CloseOutlined onClick={() => dispatch(createPostModalCancel())}  />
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
          className="file-view-post"
          label="Cover image"
          name="file"
          rules={[{ required: true, message: "Please upload a file!" }]}
        >
          {/* Input with upload button */}
          <Input
            readOnly
            value={fileName}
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
