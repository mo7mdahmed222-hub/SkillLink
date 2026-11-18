import { Outlet } from "react-router-dom";
import ClientSidebar from "./ClientSidebar";
import Header from "./Header";
import "./ClientLayout.css";

export default function ClientLayout() {
  return (
    <div className="client-layout">
      <ClientSidebar />
      <div className="client-main">
        <Header />
        <main className="client-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
