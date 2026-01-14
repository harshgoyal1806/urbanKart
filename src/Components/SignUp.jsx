const Signup = () => {
  return (
    <>
      <h2 className="mb-6 text-2xl font-semibold text-center">
        Become a Seller
      </h2>

      <form className="space-y-4">
        <input
          type="text"
          placeholder="Shop Name"
          className="w-full px-3 py-2 border-b-2 outline-none focus:border-emerald-600"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full px-3 py-2 border-b-2 outline-none focus:border-emerald-600"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full px-3 py-2 border-b-2 outline-none focus:border-emerald-600"
        />

        <button className="w-full py-2 text-white rounded-lg bg-emerald-700 hover:bg-emerald-800">
          Create Account
        </button>
      </form>
    </>
  )
}

export default Signup
