import { useState } from 'react'; 
import styles from './NavBar.module.css';
import { FaHome, FaUser, FaCode, FaTools, FaFileAlt, FaGithub, FaLinkedin } from 'react-icons/fa';
import { MdMail } from 'react-icons/md';
import { IoMdCloseCircleOutline } from "react-icons/io";

function NavBar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleNav = () => setIsOpen(!isOpen);

    return (
        <div style={{ width: '100%' }} className={styles.nav}>
            <button className={styles.showNav} onClick={toggleNav}>
               <i className='fa fa-bars'></i>
            </button>

            <nav className={`${styles.myNav} ${isOpen ? styles.on : ''}`} id='myNav'>
                <button className={styles.closeBtn} onClick={toggleNav}>
                    <IoMdCloseCircleOutline />
                </button>
                
                <a href='#'><FaHome /> Home </a>
                <a href='#'><FaUser /> About </a>
                <a href='#'><FaCode /> Projects </a>
                <a href='#'><FaTools /> Skills </a>
                <a href='#'><MdMail /> Contact </a>
                <a href='#'><FaFileAlt /> Resume </a>
                <a href='#'><FaGithub /> Github </a>
                <a href='#'><FaLinkedin /> Linkedin </a>
            </nav>
        </div>
    );
}

export default NavBar;
