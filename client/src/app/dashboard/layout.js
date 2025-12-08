import Footer from "./sections/Footer";
import { Header } from "./sections/Header";

export default function DashLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
