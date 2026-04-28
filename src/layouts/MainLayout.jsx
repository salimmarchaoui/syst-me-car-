import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function MainLayout({ children }) {
  return (
    <div className="flex bg-[#0B1220] min-h-screen">

      {/* Sidebar ثابت */}
      <Sidebar />

      {/* Content */}
<div className="flex-1 flex flex-col">
        <Topbar />

        <div className="p-6">
          {children}
        </div>

      </div>

    </div>
  );
}