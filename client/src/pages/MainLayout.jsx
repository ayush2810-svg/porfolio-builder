import Navbar from "../component/Navbar";
import Sidebar from "../component/Sidebar";
import { useState } from "react";

const css = `
  .mobile-menu-btn {
  width: 42px;
  height: 42px;
  border: 1px solid rgba(13,13,13,0.12);
  border-radius: 12px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.mobile-sidebar-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.45);
  backdrop-filter: blur(3px);
  z-index: 999;
}

.mobile-sidebar {
  position: fixed;
  top: 0;
  left: 0;

  width: 220px;
  height: 100vh;

  background: white;
  border-right: 1px solid rgba(13,13,13,0.08);

  z-index: 1000;

  transform: translateX(-100%);
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.mobile-sidebar.open {
  transform: translateX(0);
}
.mobile-sidebar {
  display: block;
}

@media (min-width: 768px) {
  .mobile-sidebar {
    display: none;
  }
}
  `;
function MainLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
    <style>{css}</style>
    <div className="h-screen flex overflow-hidden">

      <div className="hidden md:block w-[220px] flex-shrink-0">
        <Sidebar />
      </div>

      
        
          <div className= {`mobile-sidebar ${sidebarOpen ? "open":""}`}>
            <Sidebar />
          </div>
          {sidebarOpen && (
            <div
              className="mobile-sidebar-overlay"
              onClick={() => setSidebarOpen(false)}
            />
      )}

      <div className="flex-1 flex flex-col">

        <div className="flex-shrink-0">
          <Navbar setSidebarOpen={setSidebarOpen}/>
        </div>

        <div className="flex-1 overflow-y-auto">
          {children}
        </div>

      </div>

    </div>
    </>
  );
}

export default MainLayout;