import { useState } from "react";
import useAppContext from "../../context/useAppContext";
import styles from "../ComposePostModal/ComposePostModal.module.css";

interface Props {
  post: PostT;
  onClose: () => void;
}

const EditPostModal: React.FC<Props> = ({ post, onClose }) => {
  const [content, setContent] = useState(post.content);
  const { updatePost } = useAppContext();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updatePost({ ...post, content });
    onClose();
  };

  return (
    <div className={styles.modalBackdrop}>
      <div className={styles.modalContent}>
        <h2>Edit Post</h2>
        <form onSubmit={handleSubmit}>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} required />
          <div className={styles.buttons}>
            <button type="submit">Update</button>
            <button type="button" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPostModal;
