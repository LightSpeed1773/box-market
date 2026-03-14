import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./auth/ProtectedRoute";
import Login from "./admin_page/Login";
import Dashboard from "./admin_page/Dashboard";
import AdminLayout from "./admin_page/components/AdminLayout";
import Users from "./admin_page/Users";
import Logout from "./admin_page/Logout";
import Settings from "./admin_page/Settings";


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login/>} />
      <Route path="/admin/login" element={<Login />} />
      
      <Route element={<ProtectedRoute/>}>
        <Route element={<AdminLayout/>}>
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/users" element={<Users />} />
          <Route path="/admin/settings" element={<Settings />} />
          <Route path="/admin/logout" element={<Logout />} />
        </Route>
      </Route>
    </Routes>
  );
}