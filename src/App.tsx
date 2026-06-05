import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Destinations from "./components/sections/Destinations";
import QuoteStrip from "./components/sections/QuoteStrip";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Packages from "./components/sections/Packages";
import Activities from "./components/sections/Activities";
import Testimonials from "./components/sections/Testimonials";
import VideoStrip from "./components/sections/VideoStrip";
import Blog from "./components/sections/Blog";
import SmoothScroll from "./components/common/SmoothScroll";

function App() {
  return (
    <SmoothScroll>
      <Header />
      <main>
        <Hero />
        <About />
        <Destinations />
        <QuoteStrip />
        <WhyChooseUs />
        <Packages />
        <Activities />
        <Testimonials />
        <VideoStrip />
        <Blog />
      </main>
      <Footer />
    </SmoothScroll>
  );
}

export default App;
