import React, { useState } from "react";
import InputField from "../components/InputField";
import { Button } from "../components/Button";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    console.log("Email:", email);
    console.log("Password:", password);
    alert("Login clicked");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>

        <div className="flex flex-col gap-4">
          <InputField label="Email" value={email} onChange={setEmail} />
          <InputField
            label="Password"
            type="password"
            value={password}
            onChange={setPassword}
          />

          <Button onClick={handleLogin}>Login</Button>
        </div>
      </div>
    </div>
  );
}
