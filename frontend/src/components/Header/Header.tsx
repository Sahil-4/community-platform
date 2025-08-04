import { useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import styles from "./Header.module.css";
import useAppContext from "../../context/useAppContext";
import { Link } from "react-router-dom";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const { logout, user } = useAppContext();

  const handleAvatarClick = () => {
    setMenuOpen((prev) => !prev);
  };

  const handleLogoutClick = () => {
    logout();
  };

  return (
    <header className={styles.header}>
      <p className={styles.title}>Community</p>

      {user ? (
        <>
          <div className={styles.profileMenu}>
            <button className={styles.avatarButton} onClick={handleAvatarClick}>
              <FaUserCircle size={32} />
            </button>

            {menuOpen && (
              <div className={styles.dropdown}>
                <p className={styles.dropdownText}>{user.username}</p>
                <p className={styles.dropdownText}>{user.email}</p>
                <button className={styles.logoutButton} onClick={handleLogoutClick}>
                  Logout
                </button>
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          <Link to="/auth">Login</Link>
        </>
      )}
    </header>
  );
};

export default Header;
