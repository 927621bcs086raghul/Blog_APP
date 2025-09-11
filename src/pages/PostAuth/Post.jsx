import React, { useState, useEffect } from "react";
import Header from "../../components/dashboard/Header";
import { Button, Flex, Input, Modal, Table, Typography, Popconfirm, Pagination, Select } from "antd";
import "../../styles/postAuth/post.css";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPostsRequest,
  togglePublishRequest,
  deletePostRequest,
  createPostModal,
} from "../../redux/PostAuth/slice";
import CreatePost from "./CreatePost";
import { SearchOutlined } from "@ant-design/icons";

import { useNavigate } from "react-router-dom";
const { Paragraph } = Typography;

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debounced;
}

const Post = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const posts = useSelector((state) => state.posts.posts);
  const loading = useSelector((state) => state.posts.loading);
  const meta = useSelector((state) => state.posts.meta);
  const createPosts = useSelector((state) => state.posts.createPosts);
  const { user } = useSelector((state) => state.auth);

  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10); // default page size
  const [search, setSearch] = useState("");
  const author_id = user?.id || 0;
  const params = { page, size, search };

  const debouncedSearch = useDebounce(search, 500);



  useEffect(() => {
    dispatch(fetchPostsRequest({ ...params, search: debouncedSearch, page: 1 }));
  }, [debouncedSearch, page, size]);

  const handleCreate = () => {
    dispatch(createPostModal());
  };
  const columns = (dispatch, params) => [
    {
      title: "Post Name",
      dataIndex: "title",
      key: "title",
      render: (text, record) => (
        <Paragraph
          style={{ cursor: "pointer" }}
          onClick={() => navigate(`/posts/${record.id}`)}
        >
          {text}
        </Paragraph>
      ),
    },
    {
      title: "Created at",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (text) => new Date(text).toLocaleString("en-IN"),
    },
    {
      title: "Updated at",
      dataIndex: "updatedAt",
      key: "updatedAt",
      render: (text) => new Date(text).toLocaleString("en-IN"),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, post) => {
        if (!post || !post.author) return null;
        if (post.author.id !== author_id) return null;

        return (
          <>
            <Button
              type="primary"
              onClick={() => {
                dispatch(
                  togglePublishRequest({
                    postId: post.id,
                    isPublished: post.is_published,
                  })
                );
                  {setSearch("")}
              }}
            >
              {post.is_published ? "Unpublish" : "Publish"}
            </Button>
            <Popconfirm
              title="Are you sure you want to delete this post?"
              okText="Yes"
              cancelText="No"
              onConfirm={() => 
                
                dispatch(deletePostRequest({ postId: post.id }))} // function to actually delete
            >
              <Button
                type="primary"
                danger
                style={{ marginLeft: 8 }}
              >
                Delete
              </Button>
            </Popconfirm>
          </>
        );
      },
    },
  ];

  return (
    <div>
      <Header />
      <div className="post-header">
        <Flex justify="space-between">
          <h2>Posts</h2>
          <Flex gap={"10px"}>
            <Input
              placeholder="Search "
              value={search}
              className="input-search-post"
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              prefix={<SearchOutlined className="search-icon" />}
            />
            <Button type="primary" onClick={handleCreate}>
              Create
            </Button>
          </Flex>
        </Flex>
      </div>
      {/* {loading ? (
        <div
          className="loading"
          style={{ textAlign: "center", padding: "20px" }}
          
        >
          <Spin size="large" tip="Loading" />
        </div>
      ) : ( */}
      <Table
        rowKey="id"
        className="table-container"
        loading={{ spinning: loading }}
        columns={columns(dispatch, params)}
        dataSource={Array.isArray(posts) ? posts : []}
        pagination={{
            current: page,
            pageSize: size,
            total: meta?.total || 0,
            showSizeChanger: true,
            position:["bottomCenter"],
            pageSizeOptions: ["5","10", "20", "50", "100"],
            onChange: (newPage, newSize) => {
              setPage(newPage);
              setSize(newSize); 
            },
      }}
        scroll={{ y: 54 * 7 + 54 }}
        locale={{
          emptyText: "No posts found",
        }}
      />
      {/* )} */}
      <Modal open={createPosts} footer={null} closable={false} centered>
        <CreatePost
        />
      </Modal>
    </div>
  );
};

export default Post;
