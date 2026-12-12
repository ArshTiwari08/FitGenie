import Header from "./Component/header";
import Footer from "./Component/Footer";
import { Outlet } from "react-router-dom";
import { useAuth } from "./context/authContext";

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      {isAuthenticated ? (
        // Private Layout
        <main>
          <Outlet />
        </main>
      ) : (
        // Public Layout
        <>
          <Header />
          <Outlet />
          <Footer />
        </>
      )}
    </>
  );
}

export default App;