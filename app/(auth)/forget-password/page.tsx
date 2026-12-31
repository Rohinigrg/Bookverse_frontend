import ForgetPasswordForm from "@/app/components/auth/ForgetPasswordForm";

export default function ForgetPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-100 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-4 text-center text-3xl font-bold text-indigo-900">
          Bookverse
        </h1>

        <h2 className="mb-2 text-center text-2xl font-semibold">
          Forgot Password?
        </h2>

        <p className="mb-8 text-center text-sm text-gray-500">
          Enter your registered email to request a password reset.
        </p>

        <ForgetPasswordForm />

        <p className="mt-6 text-center text-sm text-gray-600">
          Remember your password?{" "}
          <a href="/login" className="font-semibold text-indigo-700">
            Login
          </a>
        </p>
      </div>
    </main>
  );
}