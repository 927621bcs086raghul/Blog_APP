import React, { useState } from 'react'
import Header from "../../components/dashboard/Header";
import { Button, Flex,Input,Modal,Spin,Table } from 'antd';
import '../../styles/auth/post.css'
import { useDispatch, useSelector } from "react-redux";
import {fetchPostsRequest,togglePublishRequest,deletePostRequest} from "../../redux/PostAuth/slice"; 
import CreatePost from './CreatePost';
import { SearchOutlined } from "@ant-design/icons";

const Post = () => {
  
  const dispatch = useDispatch();
  const { posts, loading } = useSelector((state) => state.posts);
  const [page, setPage] = useState(1);
  const [size] = useState(25);
  const [search, setSearch] = useState("");
  const user = JSON.parse(localStorage.getItem("user"));
  const author_id = user?.id || 0; 
  const params = { page, size, search, author_id }; 
  const [createPost,setCreatePost]=useState(false);


  React.useEffect(() => {
  dispatch(fetchPostsRequest(params));
  }, [dispatch, page, search]);

  const handleCreate =()=>{
    setCreatePost(true);
  }

  const columns = (dispatch, params) => [
    {
      title: "Post Name",
      dataIndex: "title",
      key: "title",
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
      render: (_, post) => (
        <>
          <Button
            type="primary"
            onClick={() =>
              dispatch(
                togglePublishRequest({
                  postId: post.id,
                  isPublished: post.is_published,
                  meta: params,
                })
              )
            }
          >
            {post.is_published ? "Published" : "Unpublished"}
          </Button>

          <Button
            type="primary"
            danger
            style={{ marginLeft: 8 }}
            onClick={() =>
              dispatch(deletePostRequest({ postId: post.id, meta: params }))
            }
          >
            Delete
          </Button>
        </>
      ),
    },
  ];
  
  return (
    <div>
      <Header/>
      <div className='post-header'>
        <Flex justify='space-between' >
        <h2>posts</h2>
          <Flex gap={"10px"}>
          <Input
          
            placeholder="Search "
            value={search}
            className='input-search-post'
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1); 
            }}
            prefix={<SearchOutlined className="search-icon"  />}
          />
          <Button type='primary' onClick={handleCreate}>Create</Button>
          </Flex>
      </Flex>
      </div>
            {loading ? (
            <div className="loading" style={{ textAlign: 'center', padding: '20px' }}>
              <Spin size="large" tip="Loading" />
            </div>
        ) : (
            <Table
              rowKey="id"
              columns={columns(dispatch, params)}
              dataSource={posts}
              pagination={false} // disable if you handle pagination manually
              locale={{
                emptyText: "No posts found",
              }}
            />
        )}
      <Modal
          open={createPost}
          footer={null}
          closable={false}
          centered
        >
        <CreatePost
            isModalOpen={createPost} 
            handleCancel={() => setCreatePost(false)} /> 
      </Modal>
      
    </div>
  )
}


export default Post
