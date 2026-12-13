// TODO 05-CssModules: switch to the CSS Module → import styles from './Alert.module.css';
import './Alert.global.css';

function Alert({ title, message }) {
  return (
    // TODO 05-CssModules: use styles.box and styles.title instead of the global class names
    <div className="cm-box">
      <h4 className="cm-title">{title}</h4>
      <p>{message}</p>
    </div>
  );
}

export default Alert;
