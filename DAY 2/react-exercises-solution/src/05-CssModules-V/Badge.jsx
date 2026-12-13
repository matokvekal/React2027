import styles from './Badge.module.css';

function Badge({ title }) {
  return (
    <div className={styles.box}>
      <h4 className={styles.title}>{title}</h4>
    </div>
  );
}

export default Badge;
