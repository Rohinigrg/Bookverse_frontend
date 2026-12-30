"use client";

import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "@/app/lib/dto/login.dto";

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginDto>({
    resolver: classValidatorResolver(LoginDto),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginDto) => {
    alert(`Welcome back, ${data.email}! Ready to send to backend.`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <div>
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          {...register("email")}
          className="w-full rounded-lg border p-3"
        />
        {errors.email && (
          <p className="text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          {...register("password")}
          className="w-full rounded-lg border p-3"
        />
        {errors.password && (
          <p className="text-sm text-red-500">{errors.password.message}</p>
        )}
      </div>

      <div className="text-right">
        <a href="/forget-password" className="text-sm font-semibold text-indigo-700">
          Forgot Password?
        </a>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-lg bg-indigo-700 p-3 font-semibold text-white hover:bg-indigo-800"
      >
        Login
      </button>
    </form>
  );
}