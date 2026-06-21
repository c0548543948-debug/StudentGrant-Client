import { Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ViewStatus from './pages/ViewStatus';
import SendRequest from './pages/sendRequest/SendRequest';
import ViewRequests from './pages/admin/ViewRequests';
import RequestDetails from './pages/admin/RequestDetails';

export default function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/request/new" element={<SendRequest />} />
        <Route
          path="/status"
          element={
            <ProtectedRoute>
              <ViewStatus />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/requests"
          element={
            <AdminRoute>
              <ViewRequests />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/requests/:requestId"
          element={
            <AdminRoute>
              <RequestDetails />
            </AdminRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="footer">StudeGrant - מערכת ניהול בקשות מענקים לסטודנטים</footer>
    </>
  );
}

function NotFound() {
  return (
    <div className="page-container">
      <div className="alert alert-error">העמוד המבוקש לא נמצא.</div>
    </div>
  );
}
