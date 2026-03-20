"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthCard from "../ui/AuthCard";
import AuthHeader from "./AuthHeader";
import InputField from "../ui/InputField";
import PasswordField from "../ui/PasswordField";
import Button from "../ui/Button";
import Divider from "../ui/Divider";
import SocialButton from "../ui/SocialButton";
import GoogleIcon from "../icons/GoogleIcon";
import UserIcon from "../icons/UserIcon";

export default function LoginForm() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <AuthCard>
      <AuthHeader
        icon={<UserIcon />}
        title={isLogin ? "Welcome Back" : "Create Account"}
        subtitle={
          isLogin
            ? "Sign in to your agent dashboard"
            : "Set up your new agent account"
        }
      />

      <form onSubmit={handleSubmit} className="space-y-5">
        {!isLogin && (
          <InputField
            label="Full Name"
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            required
          />
        )}

        <InputField
          label="Email Address"
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="agent@example.com"
          required
        />

        <PasswordField
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          required
        />

        {isLogin && (
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-600">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              Remember me
            </label>
            <button
              type="button"
              className="font-medium text-blue-600 hover:text-blue-700"
            >
              Forgot password?
            </button>
          </div>
        )}

        <Button type="submit" fullWidth>
          {isLogin ? "Sign In" : "Create Account"}
        </Button>
      </form>

      <Divider />

      <SocialButton icon={<GoogleIcon />}>Continue with Google</SocialButton>

      <p className="mt-6 text-center text-sm text-gray-500">
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <button
          type="button"
          onClick={() => setIsLogin(!isLogin)}
          className="font-semibold text-blue-600 hover:text-blue-700"
        >
          {isLogin ? "Create Account" : "Sign In"}
        </button>
      </p>
    </AuthCard>
  );
}
