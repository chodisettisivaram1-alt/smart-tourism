function AdminNavbar() {

const admin = JSON.parse(localStorage.getItem("admin"));

return (

<div className="flex justify-between items-center bg-white shadow px-6 py-4">

<h2 className="text-xl font-bold text-green-700">
Admin Dashboard
</h2>

<div>

<span className="mr-4 font-semibold">
{admin?.email}
</span>

<button
className="bg-red-500 text-white px-3 py-1 rounded"
onClick={()=>{
localStorage.removeItem("admin");
window.location.href="/admin-login";
}}
>
Logout
</button>

</div>

</div>

)

}

export default AdminNavbar;