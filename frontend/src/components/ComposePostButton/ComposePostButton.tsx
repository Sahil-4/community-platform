import styles from "./ComposePostButton.module.css";

interface Props {
  onClick: () => void;
}

const ComposePostButton: React.FC<Props> = ({ onClick }) => {
  return (
    <button className={styles.button} onClick={onClick}>
      + Compose Post
    </button>
  );
};

export default ComposePostButton;
