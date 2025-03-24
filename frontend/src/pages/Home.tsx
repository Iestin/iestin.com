import styles from '../styles/Hero.module.css';

function Home() {
    return (
        <section className={styles.hero}>
            <div className={styles.heroContent}>
                <h1>Hi, I'm Iestin</h1>
                <p className={styles.subtitle}>Developer • Creator • Explorer</p>
            </div>
        </section>
    );
}

export default Home;