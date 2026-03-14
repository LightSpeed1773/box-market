import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    const res = await fetch("http://localhost:8000/users/login/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      // Store token
      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);
      localStorage.setItem("role", data.role);

      // Redirect by role
      if (data.role === "admin") navigate("/admin/dashboard");
      else setMessage("You are not allowed here!");
    } else {
      setMessage(data.error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleLogin();
        }}
        className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg"
      >
        <h1
          className="text-2xl font-bold text-center mb-6"
          style={{ color: "var(--brand-darkGreen)" }}
        >
          Admin Login
        </h1>

        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded focus:outline-none"
          style={{
            borderColor: "var(--brand-green)",
            backgroundColor: "var(--brand-lightGreen)",
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded focus:outline-none"
          style={{
            borderColor: "var(--brand-green)",
            backgroundColor: "var(--brand-lightGreen)",
          }}
        />

        <button
          type="submit"
          className="w-full py-2 font-semibold rounded transition-colors hover:bg-[#16a34a]"
          style={{
            backgroundColor: "var(--brand-green)",
            color: "white",
          }}
        >
          Login
        </button>

        {message && (
          <p
            className="mt-4 text-center text-[#770303]"
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
}

export default Login;