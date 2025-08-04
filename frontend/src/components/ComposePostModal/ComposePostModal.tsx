import { useState } from "react";
import useAppContext from "../../context/useAppContext";
import styles from "./ComposePostModal.module.css";

interface Props {
  onClose: () => void;
}

const ComposePostModal: React.FC<Props> = ({ onClose }) => {
  const [content, setContent] = useState("");
  const { createPost } = useAppContext();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createPost({ content });
    onClose();
  };

  return (
    <div className={styles.modalBackdrop}>
      <div className={styles.modalContent}>
        <h2>Compose New Post</h2>
        <form onSubmit={handleSubmit}>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            required
          />
          <div className={styles.buttons}>
            <button type="submit">Post</button>
            <button type="button" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ComposePostModal;
