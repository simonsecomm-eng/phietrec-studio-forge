import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import ScrollProgress from "../ScrollProgress";
import BackToTop from "../BackToTop";
import Seo from "../Seo";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Seo />
      <ScrollProgress />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Layout;