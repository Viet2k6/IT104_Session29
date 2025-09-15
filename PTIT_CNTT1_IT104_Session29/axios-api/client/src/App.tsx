import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import Pagination from "./components/Pagination";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <Header />
      <StudentTable />
      <Pagination />
    </div>
  );
}

export default App;
