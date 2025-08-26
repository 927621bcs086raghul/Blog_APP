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
          <div className="table">
            <table>
              <thead>
                <tr>
                  <th className="postname">Post Name</th>
                  <th className="created-at">Created at</th>
                  <th className="updated-at">Updated at</th>
                  <th className="actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.length === 0 ? (
                  <tr>
                    <td colSpan={4} style={{ textAlign: "center" }}>
                      No posts found
                    </td>
                  </tr>
                ) : (
                  posts.map((post) => (
                    <tr key={post.id}>
                      <td className="postname">{post.title}</td>
                      <td className="created-at">
                        {new Date(post.createdAt).toLocaleString("en-IN")}
                      </td>
                      <td className="updated-at">
                        {new Date(post.updatedAt).toLocaleString("en-IN")}
                      </td>

                      <td className="actions">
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
                      
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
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
