import { Link } from "react-router-dom";

function AdminSidebar() {
  return (
    <div className="w-64 h-screen bg-green-800 text-white p-5">

      <h1 className="text-2xl font-bold mb-10">
        Admin Panel
      </h1>

      <ul className="space-y-4">

        <li>
          <Link to="/admin" className="block hover:bg-green-700 p-2 rounded">
            Dashboard
          </Link>
        </li>

        <li>
          <Link to="/admin/users" className="block hover:bg-green-700 p-2 rounded">
            Users
          </Link>
        </li>

        <li>
          <Link to="/admin/places" className="block hover:bg-green-700 p-2 rounded">
            Places
          </Link>
        </li>

        <li>
          <Link to="/admin/bookings" className="block hover:bg-green-700 p-2 rounded">
            Bookings
          </Link>
        </li>

      </ul>

    </div>
  );
}

export default AdminSidebar;