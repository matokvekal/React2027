import styles from './Alert.module.css';

function Alert({ title, message }) {
  return (
    <div className={styles.box}>
      <h4 className={styles.title}>{title}</h4>
      <p>{message}</p>
    </div>
  );
}

export default Alert;
