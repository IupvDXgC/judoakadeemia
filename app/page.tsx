import About from "./about";
import Contact from "./contact";
import Header from "./header";
import Home from "./home";
import JoinUs from "./join-us-section";
import References from "./references";
import Order from "./order";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Home />
        <About />
        <Order />
        <Contact />
        <JoinUs />
        <References/>
      </main>
    </>
  );
}
