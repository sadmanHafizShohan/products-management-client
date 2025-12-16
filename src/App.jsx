import './App.css'
import Products from './components/Products';
const promiseProducts = fetch("http://localhost:5000/Products").then(res => res.json());
function App() {

  return (
    <>
      <h1>products management page</h1>
      <Products promiseProducts={promiseProducts} ></Products>
    </>
  )
}

export default App
