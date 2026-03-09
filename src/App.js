import "./App.css";
import LoanForm from "./components/LoanForm";
import { userContext } from "./context/Usercontext";
function App() {
  return (
    <userContext.Provider
      value={{ username: "John Doe", name: "John", email: "john@example.com" }}
    >
      <div className="App">
        <LoanForm />
      </div>
    </userContext.Provider>
  );
}

export default App;
