import Drive from "./components/drive/Drive";
import Find from "./components/find/Find";
import Footer from "./components/footer/Footer";
import Hero from "./components/hero/Hero";
import Luxury from "./components/luxury/Luxury";
import Navbar from "./components/navbar/Navbar";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Find />
      <Drive />
      <Luxury />
      <Footer />
    </div>
  );
}

export default App;
