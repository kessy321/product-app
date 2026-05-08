import { Card } from "react-bootstrap";
import Name from "./components/name";
import Price from "./components/price";
import Description from "./components/description";
import ProductImage from "./components/ProductImage";

function App() {
  const firstName = "Lucy";

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>

      <Card style={{ width: "300px", margin: "auto", padding: "20px"  }}>
        <ProductImage />
        <Name />
        <Price />
        <Description />
      </Card>


      <h2 style={{ marginTop: "20px" }}>
        {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
      </h2>

    </div>
  );
}

export default App;