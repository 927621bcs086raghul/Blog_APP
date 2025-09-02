import { useLocation, useNavigate } from "react-router-dom";
import Header from "../../components/dashboard/Header";
import "../../styles/dashboard/index.css";
import { Layout, Input, Flex, List, Avatar, Spin, Skeleton, Row,Affix } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import react, { useState, useEffect } from "react";
import InfiniteScroll from "react-infinite-scroll-component";

import {
  fetchPostsRequest,
  fetchPostsRequestForDashboard,
  fetchPostByIdRequestForcontent,
  addCommentRequest,
  resetPosts,
} from "../../redux/PostAuth/slice";
const { Header: AntHeader, Sider, Content } = Layout;
const Dashboard = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { posts, loading, meta, total, singlePost, comment, defaultpost } =
    useSelector((state) => state.posts);

  const [hasMore, setHasMore] = useState(true);
  const [comments, setComments] = useState([]);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 500);
  console.log("posts:", posts[0]?.comments);
  useEffect(() => {
    setComments(
      singlePost?.data?.comments ||
        (posts[0]?.comments?.length > 0 ? posts[0].comments : [])
    );
  }, [singlePost]);
  const [page, setPage] = useState(1);
  const [size] = useState(7);
  const [search, setSearch] = useState("");
  const [commentInput, setCommentInput] = useState("");
  const params = { page, size, search };
  const publishedParems = { page, size, search, is_publish: true };

  useEffect(() => {
    setPage(1);
    dispatch(resetPosts());
    dispatch(
      fetchPostsRequestForDashboard({
        page: 1,
        size,
        search,
        is_published: true,
      })
    );
  }, [dispatch, size, search]);

  useEffect(() => {
    if (page > 1) {
      dispatch(
        fetchPostsRequestForDashboard({
          page,
          size,
          search,
          is_published: true,
        })
      );
    }
  }, [dispatch, page]);
  const fetchMoreData = () => {
    if (!loading && posts?.length < total) {
      setPage((prev) => prev + 1);
    }
  };
  const handleSearch = (value) => {
    setPage(1);
    setSearch(value);
    // reset to first page
  };
  const handleFetchPost = (id) => {
    dispatch(fetchPostByIdRequestForcontent(id));
    setComments(singlePost?.data?.comments);
  };
  const handleAddComment = (e) => {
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
  };
  useEffect(() => {
    if (comment?.data) {
      const newComments = Array.isArray(comment.data)
        ? comment.data
        : [comment.data];

      setComments((prevComments = []) => [...prevComments, ...newComments]);
    }
  }, [comment]);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 500);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  console.log("raghul",posts)
  return (
    <div className="dashboard-container">
      <AntHeader className="header-dashboard">
        <Header />
      </AntHeader>
      {!isMobile ? (
        <>
          <Layout className="layout-dashboard">
            <Sider id="scrollableDiv" className="sider-dashboard">
              <Flex justify="space-between" align="center">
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
                        onClick={() => handleFetchPost(post.id)}
                        className="post-list-items"
                      >
                        <Flex gap="20px" className="post-list-items">
                          <Avatar
                            className="avatar-of-blogs"
                            src={
                              post?.img_url
                                ? post?.img_url
                                : ""
                            }
                          />
                          <Flex vertical justify="center">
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
                // Actual content
                <Flex vertical gap={"20px"} align="start">
                  <Flex align="center" gap={"10px"}>
                    <Avatar
                      className="avatar-of-blogs"
                      src={
                        singlePost?.data?.author?.img_url
                          ? singlePost.data.author?.img_url
                          : posts[0]?.author?.img_url
                          ? posts[0].author?.img_url
                          : ""
                      }
                    />
                    <Flex vertical>
                      <h4>
                        {singlePost?.data?.author
                          ? `${singlePost.data.author.first_name ?? ""} ${
                              singlePost.data.author.last_name ?? ""
                            }`
                          : `${posts[0]?.author?.first_name ?? ""} ${
                              posts[0]?.author?.last_name ?? ""
                            }`}
                      </h4>
                      <p>
                        {new Date(
                          singlePost?.data?.updatedAt || posts[0]?.updatedAt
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
                        ? singlePost.data?.img_url
                        : posts[0]?.img_url
                        ? posts[0]?.img_url
                        : ""
                    }
                    alt="post image"
                    className="post-image"
                  />
                  <h3>{singlePost?.data?.title || posts[0]?.title}</h3>
                  <p>{singlePost?.data?.content || posts[0]?.content}</p>

                  <h3 className="comment">Comments...</h3>
                  <Input
                    placeholder="comments..."
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    onPressEnter={handleAddComment}
                  />
                  <div className="comment-list">
                    <Flex vertical>
                      {comments?.length > 0 &&
                        comments.map((item) => (
                          <div key={item.id} className="comment-item">
                            <Flex justify="start">
                              <p>
                                <strong>{item.author?.first_name}</strong>:{" "}
                                {item.content}
                              </p>
                            </Flex>
                          </div>
                        ))}
                    </Flex>
                  </div>
                </Flex>
              )}
            </Content>
          </Layout>
        </>
      ) : (
        <div className="ismobile-dashboard">
          <InfiniteScroll
            dataLength={posts?.length}
            next={fetchMoreData}
            hasMore={posts?.length < total}
            loader={
              <div style={{ textAlign: "center", padding: 12 }}>
                <Skeleton />
              </div>
            }
          >
            {loading && posts.length === 0 ? (
              <List
                itemLayout="horizontal"
                dataSource={[0, 1, 2, 3, 4]}
                renderItem={(index) => (
                  <List.Item key={`skeleton-${index}`}>
                    <Skeleton
                      active
                      avatar
                      title={{ width: "70%" }}
                      paragraph={{ rows: 4 }}
                    />
                  </List.Item>
                )}
              />
            ) : (
              posts.map((post) => (
                <div
                  key={post.id}
                  className="post-item"
                  style={{ marginBottom: "40px" }}
                >
                  {/* Author info */}
                  <Flex align="center" gap="10px">
                    <Avatar
                      src={
                        post.author?.img_url
                          ? post.author?.img_url
                          : ""
                      }
                    />
                    <Flex vertical>
                      <h4>{`${post.author.first_name ?? ""} ${
                        post.author.last_name ?? ""
                      }`}</h4>
                      <p>
                        {new Date(post.updatedAt).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </Flex>
                  </Flex>

                  {/* Post image */}
                  {post?.img_url && (
                    <img
                      src={post?.img_url}
                      alt="post"
                      className="post-image"
                      style={{ margin: "10px 0", width: "100%" }}
                    />
                  )}

                  {/* Post content */}
                  <h3>{post.title}</h3>
                  <p>{post.content}</p>

                  {/* Comments */}
                  <h3 className="comment">Comments...</h3>
                  <Input
                    placeholder="Add a comment..."
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    onPressEnter={(e) => handleAddComment(e, post.id)}
                  />

                  <div className="comment-list">
                    <Flex vertical>
                      {post.comments?.length > 0 &&
                        post.comments.map((item) => (
                          <div key={item.id} className="comment-item">
                            <Flex justify="start">
                              <p>
                                <strong>{item.author?.first_name}</strong>:{" "}
                                {item.content}
                              </p>
                            </Flex>
                          </div>
                        ))}
                    </Flex>
                  </div>
                </div>
              ))
            )}
          </InfiniteScroll>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
