import PostItem from "../PostItem/PostItem";
import styles from "./PostList.module.css";

interface Props {
  posts: PostT[];
  onEdit: (post: PostT) => void;
}

const PostList: React.FC<Props> = ({ posts, onEdit }) => {
  return (
    <div className={styles.list}>
      {posts.map((post) => (
        <PostItem key={post._id} post={post} onEdit={onEdit} />
      ))}
    </div>
  );
};

export default PostList;
