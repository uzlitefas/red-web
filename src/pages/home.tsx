import About from "@/components/about/about";
import Hero from "@/components/hero/hero";
import Footer from "@/components/shared/footer";
import Testimonials from "@/components/testimonials/testimonials";
import TechTabsWithVideo from "@/components/tech/tech";

const Home = () => {
  return (
    <div>
      <Hero />
      <TechTabsWithVideo />
      <About />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Home;
