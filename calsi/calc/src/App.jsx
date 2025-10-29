import styles from "./App.module.css";
import Display from "./Components/Display";
import Button from "./Components/Button";
function App() {
  return (
    <div className={styles.calculator}>
      <Display></Display>
      <Button></Button>
    </div>
  );
}
export default App;
