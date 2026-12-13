// TODO 05-CssModules: switch to the CSS Module → import styles from './Badge.module.css';
import './Badge.global.css';

function Badge({ title }) {
  return (
    // TODO 05-CssModules: use styles.box and styles.title instead of the global class names
    <div className="cm-box">
      <h4 className="cm-title">{title}</h4>
    </div>
  );
}

export default Badge;
