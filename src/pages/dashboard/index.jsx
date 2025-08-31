import { useLocation, useNavigate } from "react-router-dom";
import Header from "../../components/dashboard/Header";
import "../../styles/dashboard/index.css";
import { Layout, Input, Flex, List, Avatar, Spin, Skeleton, Row } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import react, { useState, useEffect } from "react";
import InfiniteScroll from "react-infinite-scroll-component";

import {
  fetchPostByIdRequest,
  fetchPostsRequest,
  fetchPostByIdRequestForcontent,
  addCommentRequest,
  resetPosts,
} from "../../redux/PostAuth/slice";
const { Header: AntHeader, Sider, Content } = Layout;
const Dashboard = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { posts, loading, meta, total, singlePost, comment, defaultPostId } =
    useSelector((state) => state.posts);

  const [hasMore, setHasMore] = useState(true);
  const [comments, setComments] = useState([]);
  // useEffect(() => {
  //   // Ensure it's an array; fallback to empty array if undefined
  //   setComments(
  //     singlePost?.data?.comments ? singlePost.data.comments : posts.comments
  //   );
  // }, [singlePost]);
  const [page, setPage] = useState(1);
  const [size] = useState(7);
  const [search, setSearch] = useState("");
  const [commentInput, setCommentInput] = useState("");
  const params = { page, size, search };
  const publishedParems = { page, size, search, is_publish: true };
 

  // useEffect(() => {
  //   dispatch(resetPosts());
  //   dispatch(fetchPostsRequest({ page: 1, size, search, is_published: true }));
  // }, [dispatch, page,size,search]);

  // const fetchMoreData = () => {
  //   if (!loading && posts.length < total) {
  //     const nextPage = page + 1;
  //     setPage(nextPage);
  //     dispatch(
  //       fetchPostsRequest({ page: nextPage, size, search, is_published: true })
  //     );
  //   }
  // };

  // const handleSearch = (value) => {
  //   setPage(1);
  //   setSearch(value);
  //   // reset to first page
  // };
  // const handleFetchPost = (id) => {
  //   dispatch(fetchPostByIdRequestForcontent(id));
  //   setComments(singlePost?.data?.comments);
  // };
  // const handleAddComment = (e) => {
  //   const value = e.target.value.trim();
  //   if (!value) return;
   
  //   let postid;
  //   if (singlePost.length > 0) {
  //     postid = singlePost?.data?.id;
  //   } else {
  //     postid = posts[0]?.id;
  //   }
  //   dispatch(addCommentRequest({ postId: postid, content: value }));
  //   setCommentInput("");
  // };
  // useEffect(() => {
  //   if (comment?.data) {
  //     const newComments = Array.isArray(comment.data)
  //       ? comment.data
  //       : [comment.data];

  //     setComments((prevComments = []) => [...prevComments, ...newComments]);
  //   }
  // }, [comment]);
  return (
    <div className="dashboard-container">
      <AntHeader className="header-dashboard">
        <Header />
      </AntHeader>
      <Layout className="layout-dashboard">
        <Sider id="scrollableDiv" className="sider-dashboard">
          <Flex justify="space-between" align="">
            <h3>Published Blogs</h3>
            <Input
              placeholder="Search "
              value={search}
              className="input-search-post-dashboard"
              // onChange={(e) => {
              //   setSearch(e.target.value);
              //   setPage(1);
              // }}
              prefix={<SearchOutlined className="search-icon" />}
            />
          </Flex>
          <InfiniteScroll
            dataLength={posts.length} // current number of items
            // next={fetchMoreData} // fetch next page
            hasMore={posts.length < total} // whether more posts exist
            loader={
              <div style={{ textAlign: "center", padding: 12 }}>
                <Spin />
              </div>
            }
            scrollableTarget="scrollableDiv"
          >
            <List
              itemLayout="horizontal"
              dataSource={posts} 
              renderItem={(post, index) =>
                loading ? (
                  <List.Item key={index}>
                    <Skeleton
                      active
                      avatar
                      title={{ width: "70%" }}
                      paragraph={{ rows: 2 }}
                    />
                  </List.Item>
                ) : (
                  <List.Item
                    key={post.id}
                    // onClick={() => handleFetchPost(post.id)}
                  >
                    <Flex gap="20px">
                      <Avatar
                        className="avatar-of-blogs"
                        src={post.img_url || ""}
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
                )
              }
            />
          </InfiniteScroll>
        </Sider>
       <Content className="content-post-dashboard">
  {loading || (!singlePost?.data && posts.length === 0) ? (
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
            singlePost?.data?.author?.img_url ||
            posts[0]?.author?.img_url ||
            ""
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
        src={singlePost?.data?.img_url || posts[0]?.img_url}
        alt="post image"
        className="post-image"
      />
      <h3>{singlePost?.data?.title || posts[0]?.title}</h3>
      <p>{singlePost?.data?.content || posts[0]?.content}</p>

      <h3 className="comment">Comments...</h3>
      <Input
        placeholder="comments..."
        value={commentInput}
        // onChange={(e) => setCommentInput(e.target.value)}
        // onPressEnter={handleAddComment}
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
    </div>
  );
};

export default Dashboard;
