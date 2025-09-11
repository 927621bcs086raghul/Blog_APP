/* eslint-disable react-hooks/exhaustive-deps */
import Header from "../../components/dashboard/Header";
import "../../styles/dashboard/index.css";
import {
  Layout,
  Input,
  Flex,
  List,
  Avatar,
  Spin,
  Skeleton,
  Affix,
} from "antd";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import {
  SearchOutlined,
  DeleteOutlined,
  EditOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import  { useState, useEffect } from "react";
import InfiniteScroll from "react-infinite-scroll-component";

import {
  fetchPostsRequestForDashboard,
  fetchPostByIdRequestForcontent,
  addCommentRequest,
  deleteCommentRequest,
  editCommentRequest,
  resetPosts,
} from "../../redux/PostAuth/slice";
const { Header: AntHeader, Sider, Content } = Layout;
dayjs.extend(relativeTime);
function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debounced;
}
const Dashboard = () => {
  const dispatch = useDispatch();
  const {
    posts,
    loading,
    total,
    singlePost,
    comment,
    defaultpost,
    commentStatus,
    commentLoading,
  } = useSelector((state) => state.posts);
  const  user  = useSelector(({auth}) => auth.user);
  const [comments, setComments] = useState([]);
  const [addcomment, SetAddcomment] = useState(false);
  const [isEdit,setIsEdit] =useState(false);
  const [forEditPostId,setForEditPostId] = useState(0);
  const [forEditommentId,setForommentPostId] = useState(0); 
  const [page, setPage] = useState(1);
  const [size] = useState(7);
  const [search, setSearch] = useState("");
  const [commentInput, setCommentInput] = useState("");
  const [fetchedFirstPost, setFetchedFirstPost] = useState(false);
  const [activePostId, setActivePostId] = useState(null);
  const debouncedSearch = useDebounce(search, 500); // <-- use debounce
  useEffect(() => {
    setComments(
      singlePost?.data?.comments ||
        (posts[0]?.comments?.length > 0 ? posts[0].comments : [])
    );
  }, [singlePost]);
  useEffect(() => {
    setPage(1);
    dispatch(resetPosts());
    dispatch(
      fetchPostsRequestForDashboard({
        page: 1,
        size,
        search: debouncedSearch, // <-- use debounced value
        is_published: true,
      })
    );
  }, [dispatch, size, debouncedSearch]); // <-- update dependency

  useEffect(() => {
    if (page > 1) {
      dispatch(
        fetchPostsRequestForDashboard({
          page,
          size,
          search: debouncedSearch, // <-- use debounced value
          is_published: true,
        })
      );
    }
  }, [dispatch, page, debouncedSearch]); // <-- update dependency
  useEffect(() => {
    if (!fetchedFirstPost && posts.length > 0) {
      let firstpublishedId=0;
      for(let i=0;i<total;i++){
      if(posts[firstpublishedId].is_published){
        break;
      }
      else{
        firstpublishedId++;

      }
      }
      dispatch(fetchPostByIdRequestForcontent(posts[firstpublishedId].id));
      setFetchedFirstPost(true)
    }
  }, [dispatch, posts, fetchedFirstPost]);

  const fetchMoreData = () => {
    if (!loading && posts?.length < total) {
      setPage((prev) => prev + 1);
    }
  };

  const handleFetchPost = (id) => {
    dispatch(fetchPostByIdRequestForcontent(id));
    setComments(singlePost?.data?.comments);
  };

  const handleAddComment = (e) => {
    if(!isEdit){
    SetAddcomment(true);
    const value = e.target.value.trim();
    if (!value) return;

    let postid;
    if (singlePost?.length > 0) {
      postid = singlePost?.data?.id;
    } else {
      postid = posts[0]?.id;
    }
    dispatch(addCommentRequest({ postId: postid, content: value }));
    setCommentInput("");
    }
    else{
    const value = e.target.value.trim();
    
      dispatch(editCommentRequest({ postId:forEditPostId, commentId:forEditommentId ,value }));
   if (!commentStatus) {
    const updatedComments = comments.map(item =>
      item.id === forEditommentId ? { ...item, content: value } : item
    );

    if (!commentStatus) { 
        setComments(updatedComments);
    }
  
    }
    setIsEdit(false);
    setCommentInput("")
    }
  };
  
  useEffect(() => {
    if (comment?.data && addcomment && !commentStatus) {
      const newComments = Array.isArray(comment.data)
        ? comment.data
        : [comment.data];

      setComments((prevComments = []) => [...prevComments, ...newComments]);
      SetAddcomment(false);
    }
  }, [comment]);

  const handleDeleteComment = (postId, commentId) => {
    dispatch(deleteCommentRequest({ postId, commentId }));
    if (!commentStatus) {
      setComments((prev) => {
        const updated = prev.filter((c) => c.id !== commentId);
        return updated;
      });
    }




  };
  const handleEditComment = (postId, commentId) =>{
    setIsEdit(true)
    setCommentInput(comments.find(c => c.id === commentId)?.content)
setForEditPostId(postId);
setForommentPostId(commentId);
  }


  return (
    <div className="dashboard-container">
      <AntHeader className="header-dashboard">
        <Header />
      </AntHeader>

      <>
        <Layout className="layout-dashboard">
          <Sider id="scrollableDiv" className="sider-dashboard">
            <Affix target={() => document.getElementById("scrollableDiv")}>
              <div className="sider-head-fixed">
                <Flex justify="space-between" align="center" >
                  <h3>Published Blogs</h3>
                  <Input
                    placeholder="Search "
                    value={search}
                    className="input-search-post-dashboard"
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                    prefix={<SearchOutlined className="search-icon" />}
                  />
                </Flex>
              </div>
            </Affix>
            <InfiniteScroll
              dataLength={posts?.length}
              next={fetchMoreData}
              hasMore={posts?.length < total}
              loader={
                <div style={{ textAlign: "center", padding: 12 }}>
                  <Skeleton />
                </div>
              }
              scrollableTarget="scrollableDiv"
            >
              {loading && posts?.length === 0 ? (
                <List
                  itemLayout="horizontal"
                  dataSource={[0, 1, 2, 3, 4]} // Use an array of indexes
                  renderItem={(index) => (
                    <List.Item key={`skeleton-${index}`}>
                      <Skeleton
                        active
                        avatar
                        title={{ width: "70%" }}
                        paragraph={{ rows: 2 }}
                      />
                    </List.Item>
                  )}
                />
              ) : (
                <List
                  itemLayout="horizontal"
                  dataSource={posts}
                  renderItem={(post) => (
                    <List.Item
                      key={post.id}
                      onClick={() => {
                        setActivePostId(post.id);
                        handleFetchPost(post.id);
                      }}
                      className={`post-list-items ${
                        activePostId === post.id ? "active-post" : ""
                      }`}
                    >
                      <Flex gap="20px" className="post-list-items">
                        <Avatar
                          className="avatar-of-blogs"
                          src={post?.img_url ? post?.img_url : ""}
                        />
                        <Flex vertical justify="center" gap={"10px"}>
                          <h3>{post.title}</h3>
                          <p>
                            {post.author.first_name},{" "}
                            {new Date(post.updatedAt).toLocaleDateString(
                              "en-GB",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              }
                            )}
                          </p>
                        </Flex>
                      </Flex>
                    </List.Item>
                  )}
                />
              )}
            </InfiniteScroll>
          </Sider>

          <Content className="content-post-dashboard">
            <Spin spinning={commentLoading} style={{ position: "absolute" }}>
              {defaultpost || (!singlePost?.data && posts?.length === 0) ? (
                // Skeleton loader for content
                <div style={{ padding: "20px", width: "100%" }}>
                  <Skeleton
                    avatar
                    active
                    title={{ width: "50%" }}
                    paragraph={{ rows: 6 }}
                  />
                </div>
              ) : (
                <Flex vertical gap={"20px"} align="start">
                  <Flex align="center" gap={"10px"}>
                    <Avatar
                      className="avatar-of-blogs"
                      src={
                        singlePost?.data?.author?.img_url
                      
                      }
                    />
                    <Flex vertical>
                      <h4>
                         {`${singlePost.data?.author?.first_name ?? ""} ${
                              singlePost.data?.author?.last_name ?? ""
                            }`}
                          
                      </h4>
                      <p>
                        {new Date(
                          singlePost?.data?.updatedAt 
                        ).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </Flex>
                  </Flex>

                  <img
                    src={
                      singlePost?.data?.img_url
                        
                    }
                    alt="post img"
                    className="post-image"
                  />
                  <h3>{singlePost?.data?.title}</h3>
                  <p>{singlePost?.data?.content }</p>

                  <h3 className="comment">Comments...</h3>
                  <Input
                    placeholder="comments..."
                    value={commentInput}
                    className="comment-input"
                    onChange={(e) => setCommentInput(e.target.value)}
                    onPressEnter={handleAddComment}
                  />
                  <div className="comment-list">
                    <Flex vertical>
                      {comments?.length > 0 &&
                        comments.map((item) => (
                          <div key={item.id} className="comment-item">
                            <Flex justify="start" gap={"10px"}>
                              {/* <p>
                                <strong>{item.author?.first_name}</strong>:{" "}
                                {item.content}
                              </p>
                              {(user?.id === singlePost?.author?.id ||
                                user?.id === item?.author?.id) && (
                                <>
                                  <DeleteOutlined
                                    onClick={() =>
                                      handleDeleteComment(
                                        singlePost?.data?.id,
                                        item?.id
                                      )
                                    }
                                  />
                                  <EditOutlined />
                                </>
                              )} */}
                              <Avatar src={item?.author?.img_url} />
                              <Flex vertical>
                                <p className="commenter-name-with-time">
                                  <strong>
                                    {item.author?.first_name +
                                      " " +
                                      item.author?.last_name}
                                  </strong>{" "}
                                  {dayjs(item.createdAt).fromNow()}
                                </p>
                                <Flex>
                                  <p>{item.content}</p></Flex>
                                  {(user?.id === singlePost?.author?.id ||
                                    user?.id === item?.author?.id) && (
                                    <Flex>
                                    <>
                                    <div onClick={() =>
                                    
                                          handleDeleteComment(
                                            singlePost?.data?.id,
                                            item?.id
                                          )
                                        } >
<Flex>
                                    
                                      <DeleteOutlined
                                        
                                      /><p>delete</p></Flex>
                                      </div>
                                      <div onClick={()=>
                                           handleEditComment(
                                            singlePost?.data?.id,
                                            item?.id
                                          )
                                        }>
                                        <Flex>
                                      <EditOutlined
                                      className="comment-icon"
                                        
                                      /><p>edit</p></Flex>
                                      </div>
                                    </>
                                    </Flex>
                                  )}
                              </Flex>
                            </Flex>
                          </div>
                        ))}
                    </Flex>
                  </div>
                </Flex>
              )}
            </Spin>
          </Content>
        </Layout>
      </>
    </div>
  );
};

export default Dashboard;
