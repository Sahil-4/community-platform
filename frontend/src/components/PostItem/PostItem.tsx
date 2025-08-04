import styles from "./PostItem.module.css";
import useAppContext from "../../context/useAppContext";

interface Props {
  post: PostT;
  onEdit: (post: PostT) => void;
}

const PostItem: React.FC<Props> = ({ post, onEdit }) => {
  const { deletePost } = useAppContext();
  const authorName = typeof post.author === "string" ? "Unknown" : post.author.username;

  return (
    <div className={styles.card}>
      <p className={styles.author}>By: {authorName}</p>
      <p className={styles.content}>{post.content}</p>
      <div className={styles.actions}>
        <button onClick={() => onEdit(post)}>Edit</button>
        <button onClick={() => deletePost(post._id)}>Delete</button>
      </div>
    </div>
  );
};

export default PostItem;
