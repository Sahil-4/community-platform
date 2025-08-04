import { useEffect, useState } from "react";
import useAppContext from "../context/useAppContext";
import Header from "../components/Header/Header";
import ComposePostButton from "../components/ComposePostButton/ComposePostButton";
import ComposePostModal from "../components/ComposePostModal/ComposePostModal";
import EditPostModal from "../components/EditPostModal/EditPostModal";
import PostList from "../components/PostList/PostList";

const Home = () => {
  const { posts, getAllPosts } = useAppContext();
  const [showCompose, setShowCompose] = useState(false);
  const [editingPost, setEditingPost] = useState<PostT | null>(null);

  useEffect(() => {
    getAllPosts();
  }, []);

  return (
    <>
      <Header />
      <div>
        <ComposePostButton onClick={() => setShowCompose(true)} />
        <PostList posts={posts} onEdit={setEditingPost} />
        {showCompose && <ComposePostModal onClose={() => setShowCompose(false)} />}
        {editingPost && <EditPostModal post={editingPost} onClose={() => setEditingPost(null)} />}
      </div>
    </>
  );
};

export default Home;
