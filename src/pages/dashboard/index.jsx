import { useLocation, useNavigate } from "react-router-dom";
import Header from "../../components/dashboard/Header";
import "../../styles/dashboard/index.css";
import { Layout, Input, Flex, List, Avatar, Spin, Skeleton, Row } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import react, { useState, useEffect } from "react";
import { fetchPostsRequest } from "../../redux/PostAuth/slice";
const { Header: AntHeader, Sider, Content } = Layout;
const Dashboard = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { posts, loading, meta } = useSelector((state) => state.posts);
  const [page, setPage] = useState(1);
  const [size] = useState(25);
  const [search, setSearch] = useState("");
  const user = JSON.parse(localStorage.getItem("user"));
  const params = { page, size, search };
  const publishedParems = { page, size, search };
  useEffect(() => {
    dispatch(fetchPostsRequest(params));
  }, [dispatch, page, search]);
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
  );
  useEffect(() => {
    dispatch(fetchPostsRequest(publishedParems));
  }, [dispatch, page, search]);
  return (
    <div className="dashboard-container">
      <AntHeader className="header-dashboard">
        <Header />
      </AntHeader>
      <Layout className="layout-dashboard">
        <Sider className="sider-dashboard">
          <Flex justify="space-between" align="">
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
          
            <List
              itemLayout="horizontal"
              dataSource={loading ? Array.from({ length: 10 }, (_, i) => ({ key: i })) : sortedPosts}// 👈 show 10 skeletons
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
                  <List.Item key={post.id}>
                    <Flex gap="20px">
                      <Avatar
                        className="avatar-of-blogs"
                        src={post.author.img_url || ""}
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
        </Sider>
        <Content className="content-post-dashboard"></Content>
      </Layout>
    </div>
  );
};

export default Dashboard;
