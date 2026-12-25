import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRouter from "./components/router/AppRouter"

function App() {
  return (
    <>
      <Navbar />

      <main>
        <AppRouter />
      </main>

      <Footer />
    </>
  );
}

export default App;
