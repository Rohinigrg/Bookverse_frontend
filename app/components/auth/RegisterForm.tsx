"use client";

import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { RegisterDto } from "@/app/lib/dto/register.dto";

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterDto>({
    resolver: classValidatorResolver(RegisterDto),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (data: RegisterDto) => {
    alert(`Welcome to Bookverse, ${data.name}! Ready to send to backend.`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <div>
        <label>Full Name</label>
        <input type="text" placeholder="Enter your full name" {...register("name")} className="w-full rounded-lg border p-3" />
        {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
      </div>

      <div>
        <label>Username</label>
        <input type="text" placeholder="Choose a username" {...register("username")} className="w-full rounded-lg border p-3" />
        {errors.username && <p className="text-sm text-red-500">{errors.username.message}</p>}
      </div>

      <div>
        <label>Email</label>
        <input type="email" placeholder="Enter your email" {...register("email")} className="w-full rounded-lg border p-3" />
        {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
      </div>

      <div>
        <label>Password</label>
        <input type="password" placeholder="At least 8 characters" {...register("password")} className="w-full rounded-lg border p-3" />
        {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
      </div>

      <div>
        <label>Confirm Password</label>
        <input type="password" placeholder="Enter password again" {...register("confirmPassword")} className="w-full rounded-lg border p-3" />
        {errors.confirmPassword && <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting} className="rounded-lg bg-indigo-700 p-3 font-semibold text-white hover:bg-indigo-800">
        Create Account
      </button>
    </form>
  );
}