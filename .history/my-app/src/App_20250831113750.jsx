export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <nav className="flex flex-col md:flex-row md:space-x-6 bg-white p-4 shadow">
        <a href="#" className="hover:text-blue-600">Home</a>
        <a href="#" className="hover:text-blue-600">Features</a>
        <a href="#" className="hover:text-blue-600">Contact</a>
      </nav>

      {/* Hero Section */}
      <section className="text-center p-10">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Welcome to Tailwind Practice</h1>
        <img
          src="https://via.placeholder.com/600x200"
          alt="Hero"
          className="mx-auto rounded-lg shadow-lg transition-transform duration-300 hover:scale-105"
        />
      </section>

      {/* Features Grid */}
      <section className="p-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded shadow">Feature 1</div>
        <div className="bg-white p-6 rounded shadow">Feature 2</div>
        <div className="bg-white p-6 rounded shadow">Feature 3</div>
      </section>

      {/* Table Section */}
      <section className="p-10">
        <h2 className="text-2xl font-bold mb-4">User Table</h2>
        <table className="min-w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Age</th>
              <th className="border px-4 py-2">City</th>
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-gray-100">
              <td className="border px-4 py-2">Aditi</td>
              <td className="border px-4 py-2">22</td>
              <td className="border px-4 py-2">Mumbai</td>
            </tr>
            <tr className="bg-gray-50 hover:bg-gray-100">
              <td className="border px-4 py-2">Rahul</td>
              <td className="border px-4 py-2">25</td>
              <td className="border px-4 py-2">Pune</td>
            </tr>
            <tr className="hover:bg-gray-100">
              <td className="border px-4 py-2">Sara</td>
              <td className="border px-4 py-2">28</td>
              <td className="border px-4 py-2">Delhi</td>
            </tr>
            <tr className="bg-gray-50 hover:bg-gray-100">
              <td className="border px-4 py-2">John</td>
              <td className="border px-4 py-2">30</td>
              <td className="border px-4 py-2">Goa</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Contact Form */}
      <section className="p-10">
        <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
        <form className="space-y-4 max-w-md">
          <input type="text" placeholder="Name"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />

          <input type="email" placeholder="Email"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />

          <input type="password" placeholder="Password"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />

          <button type="submit"
            className="w-full rounded bg-blue-500 text-white px-4 py-2 hover:bg-blue-600">
            Submit
          </button>
        </form>
      </section>
    </div>
  );
}
