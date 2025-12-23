import Header from "./components/header";
export default function AuthLayout({ children }) {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header />
      <div className="flex-1 overflow-auto">
        {children}
      </div>
    </div>
  );
}
