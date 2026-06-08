"use client";

import { useState, useEffect } from "react";
import { useMutation } from "@apollo/client/react";
import { LOGIN } from "@/graphql/mutations";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedEmail, setLoggedEmail] = useState("");

  const [login] = useMutation<
    { login: { token: string; user: { email: string } } },
    { email: string; password: string }
  >(LOGIN);

  useEffect(() => {
    const storedEmail = localStorage.getItem("email");

    if (storedEmail) {
      setLoggedEmail(storedEmail);
    }
  }, []);

  const handleLogin = async () => {
    try {
      const { data } = await login({
        variables: {
          email,
          password,
        },
      });

      if (!data?.login) {
        throw new Error("Login failed");
      }

      localStorage.setItem("token", data.login.token);

      localStorage.setItem("email", data.login.user.email);

      setLoggedEmail(data.login.user.email);

      alert("Login Successful");

      router.push("/home");
    } catch (error) {
      console.log(error);
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center gap-10">

      {/* Login Form */}

      <div className="w-96 rounded-lg border p-6 shadow-lg">
        <h1 className="mb-4 text-2xl font-bold">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="mb-4 w-full border p-2"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="mb-4 w-full border p-2"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={handleLogin}
          className="w-full rounded bg-green-500 p-2 text-white"
        >
          Login
        </button>
      </div>

      {/* Login Status */}

      <div className="rounded-lg border p-6 shadow-lg">
        <h2 className="mb-4 text-xl font-bold">
          Login Status
        </h2>

        <p className="mb-2">
          Email: {loggedEmail}
        </p>

        <p className="text-green-600 font-semibold">
          Login Successful
        </p>
      </div>

    </div>
  );
}