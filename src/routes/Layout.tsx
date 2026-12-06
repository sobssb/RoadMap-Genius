import { Outlet } from "react-router";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

const Layout = () => {
  return (
    <article className="flex flex-col min-h-screen">
      <Nav />

      <section className="grow">
        <Outlet />
      </section>

      <Footer />
    </article>
  );
};

export default Layout;
