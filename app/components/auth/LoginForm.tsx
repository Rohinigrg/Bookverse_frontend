
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "@/app/lib/dto/login.dto";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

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
  alert(`Welcome back, ${data.email}!`);
  router.push("/dashboard");
};

  const router = useRouter();

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5 font-[family-name:var(--font-alice)]"
    >
      {/* Email */}
      <div>
        <label className="mb-2 block text-base font-medium text-[#56371f]">
          Email
        </label>

        <input
          type="email"
          placeholder="Enter your email"
          {...register("email")}
          className="h-10 w-full rounded-md border border-gray-300 px-3 text-base outline-none focus:border-[#70451f]"
        />

        {errors.email && (
          <p className="mt-1 text-sm text-red-500">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Password */}
      <div>
        <label className="mb-2 block text-base font-medium text-[#56371f]">
          Password
        </label>

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            {...register("password")}
            className="h-10 w-full rounded-md border border-gray-300 px-3 pr-14 text-base outline-none focus:border-[#70451f]"
          />

          <button
  type="button"
  onClick={() => setShowPassword(!showPassword)}
  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#70451f]"
>
  {showPassword ? (
    <EyeOff size={18} />
  ) : (
    <Eye size={18} />
  )}
</button>
        </div>

        {errors.password && (
          <p className="mt-1 text-sm text-red-500">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Remember me and Forgot Password */}
      <div className="flex items-center justify-between text-sm">
        <label className="flex cursor-pointer items-center gap-2 text-[#56371f]">
          <input
            type="checkbox"
            className="h-4 w-4 accent-[#70451f]"
          />
          Remember me
        </label>

        <a
          href="/forget-password"
          className="font-semibold text-[#70451f] hover:underline"
        >
          Forgot Password?
        </a>
      </div>

      {/* Login button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-[#70451f] p-3 font-semibold text-white hover:bg-[#56371f] disabled:opacity-60"
      >
        Login
      </button>
    </form>
  );
}
