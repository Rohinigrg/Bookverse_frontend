
import LoginForm from "@/app/components/auth/LoginForm";
import Image from "next/image";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#f3f0ed] flex items-center justify-center p-4">
      <div className="flex w-full max-w-4xl min-h-[460px] bg-white shadow-lg overflow-hidden">

        {/* Left side */}
        <div className="hidden md:flex w-[43%] bg-[#70451f] flex-col items-center justify-center text-white p-8">
          <Image
            src="/images/bookverse-logo.png"
            alt="BookVerse Logo"
            width={140}
            height={140}
          />

          <h1 className="text-3xl font-normal font-[family-name:var(--font-alkalami)] mt-2">
            BookVerse
          </h1>

          <p className="text-sm mt-0.3 font-[family-name:var(--font-alice)]">
            Great Books, Better Days!
          </p>
        </div>

        {/* Right side */}
        <div className="flex-1 flex items-center justify-center p-8 md:p-12">
              <div className="w-full max-w-sm">
              <h2 className="text-2xl font-normal text-[#56371f] font-[family-name:var(--font-alkalami)]">
                Welcome Back!
              </h2>

              <p className="text-sm text-gray-500 mt-0.5 mb-8">
                Login to your account.
              </p>
            <LoginForm />

            <p className="text-center text-sm text-gray-600 mt-6">
              Don't have an account?{" "}
              <a
                href="/register"
                className="font-semibold text-[#70451f]"
              >
                Register
              </a>
            </p>

          </div>
        </div>

      </div>
    </main>
  );
}
