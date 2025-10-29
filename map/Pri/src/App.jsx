import styles from "./App.module.css";
import "./App.css";
import Error from "./components/Error";
import Item from "./components/Item";
import Container from "./components/Container"


function App() {
  let fruits = ["Banana", "Mango", "Guava", "Grapes", "WaterMelen", "Apple"];
  // let fruits=[]

  return (
    <>
    <Container>
      <h1 className="headFirst">Healthy Fruits</h1>
      <Error items={fruits}></Error>
      <Item items={fruits}></Item>
    </Container>
    <Container>
      Hi , My name is Shivendra singh. 
    </Container>
    </>

  );
}
export default App;
