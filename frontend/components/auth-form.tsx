"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const registerSchema = z.object({
  businessName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  businessType: z.string().min(1)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export function AuthForm({ mode }: { mode: "login" | "register" | "forgot" }) {
  const schema = mode === "register" ? registerSchema : loginSchema;
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });
  const onSubmit = handleSubmit(() => {
    window.location.href = "/dashboard";
  });

  if (mode === "forgot") {
    return (
      <form className="card mx-auto w-full max-w-md p-6">
        <h1 className="text-2xl font-extrabold">Reset password</h1>
        <p className="mt-2 text-sm text-slate-500">Enter your email and we will send reset instructions.</p>
        <input className="input mt-6" placeholder="Email address" type="email" />
        <button className="btn-primary mt-4 w-full" type="button">Send reset link</button>
        <Link className="mt-4 block text-center text-sm font-semibold text-primary" href="/login">Back to login</Link>
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card mx-auto w-full max-w-md p-6">
      <h1 className="text-2xl font-extrabold">{mode === "register" ? "Create business account" : "Welcome back"}</h1>
      <p className="mt-2 text-sm text-slate-500">{mode === "register" ? "Start your workspace and public booking page." : "Login to manage bookings."}</p>
      {mode === "register" && (
        <>
          <label className="mt-6 block text-sm font-semibold">Business name</label>
          <input className="input mt-2" {...register("businessName")} />
          <label className="mt-4 block text-sm font-semibold">Business type</label>
          <select className="input mt-2" {...register("businessType")}>
            {["Restaurant", "Clinic", "Salon", "Gym", "Other"].map((type) => <option key={type}>{type}</option>)}
          </select>
        </>
      )}
      <label className="mt-4 block text-sm font-semibold">Email</label>
      <input className="input mt-2" type="email" {...register("email")} />
      <label className="mt-4 block text-sm font-semibold">Password</label>
      <input className="input mt-2" type="password" {...register("password")} />
      {Object.keys(errors).length > 0 && <p className="mt-3 text-sm text-danger">Please complete all required fields correctly.</p>}
      <button className="btn-primary mt-6 w-full" type="submit">{mode === "register" ? "Start Free Trial" : "Login"}</button>
      <div className="mt-4 flex justify-between text-sm">
        <Link className="font-semibold text-primary" href={mode === "register" ? "/login" : "/register"}>{mode === "register" ? "Have an account?" : "Create account"}</Link>
        {mode === "login" && <Link className="font-semibold text-primary" href="/forgot-password">Forgot password?</Link>}
      </div>
    </form>
  );
}
