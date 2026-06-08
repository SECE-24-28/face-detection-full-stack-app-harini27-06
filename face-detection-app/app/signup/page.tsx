"use client";

import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { SIGNUP } from "@/graphql/mutations";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const [signup] = useMutation(SIGNUP);

  const handleSignup = async () => {
    try {
      await signup({
        variables: {
          email,
          password,
        },
      });

      alert("Signup Successful");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-96 border p-6">
        <h1>Sign Up</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 mt-3"
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mt-3"
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={handleSignup}
          className="mt-3 bg-blue-500 text-white px-4 py-2"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}