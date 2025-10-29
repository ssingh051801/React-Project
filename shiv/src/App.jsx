import Head from "./components/Head";
import Input from "./components/InputData";
import Output from "./components/Output";

function App() {
  return (
    <>
      <div className="main">
        <Head></Head>
        <div className="body">
          <Input></Input>
          <Output></Output>
        </div>
      </div>
    </>
  );
}
export default App;
