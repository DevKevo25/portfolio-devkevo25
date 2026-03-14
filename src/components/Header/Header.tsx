import NavBar from '../NavBar/NavBar.tsx'
import styles from './Header.module.css'
function Header(){
    return(
        <div className={styles.header}>
            <NavBar/><br/>
            <h1>KEVO PORTFOLIO</h1>
        </div>
    )
}
export default Header