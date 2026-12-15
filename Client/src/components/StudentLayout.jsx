import Sidebar from './Sidebar';

function StudentLayout({ children }) {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-content">
        {children}
      </main>
    </div>
  );
}

export default StudentLayout;