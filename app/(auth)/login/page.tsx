import LoginForm from "@/app/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-100 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-4 text-center text-3xl font-bold text-indigo-900">
          Bookverse
        </h1>

        <h2 className="mb-2 text-center text-2xl font-semibold">
          Welcome Back
        </h2>

        <p className="mb-8 text-center text-sm text-gray-500">
          Login to continue your reading journey.
        </p>

        <LoginForm />

        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <a href="/register" className="font-semibold text-indigo-700">
            Register
          </a>
        </p>
      </div>
    </main>
  );
}