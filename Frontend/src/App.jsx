import Header from "./Components/header";
import Footer from "./Components/footer";
import { Outlet } from "react-router-dom";
import { useAuth } from "./context/Authcontext";

function App() {
  const { loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

export default App;