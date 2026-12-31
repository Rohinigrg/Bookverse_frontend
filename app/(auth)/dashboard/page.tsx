
import Link from "next/link";
import Image from "next/image";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#f3f0ed]">
      {/* Navbar */}
      <nav className="flex items-center justify-between bg-white px-8 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <Image
            src="/images/bookverse-logo.png"
            alt="BookVerse Logo"
            width={45}
            height={45}
          />
          <h1 className="text-2xl text-[#70451f] font-[family-name:var(--font-alkalami)]">
            BookVerse
          </h1>
        </div>

        <Link
          href="/login"
          className="rounded-md bg-[#70451f] px-5 py-2 text-white hover:bg-[#56371f]"
        >
          Logout
        </Link>
      </nav>

      {/* Welcome Section */}
      <section className="mx-auto max-w-6xl px-8 py-16">
        <h2 className="text-3xl text-[#56371f] font-[family-name:var(--font-alkalami)]">
          Welcome to BookVerse!
        </h2>

        <p className="mt-3 text-gray-600 font-[family-name:var(--font-alice)]">
          Discover your next favourite book and enjoy your reading journey.
        </p>

        {/* Dashboard Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="text-xl text-[#70451f] font-[family-name:var(--font-alkalami)]">
              Explore Books
            </h3>
            <p className="mt-2 text-gray-600">
              Discover books from different categories.
            </p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="text-xl text-[#70451f] font-[family-name:var(--font-alkalami)]">
              My Library
            </h3>
            <p className="mt-2 text-gray-600">
              Keep track of your favourite books.
            </p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="text-xl text-[#70451f] font-[family-name:var(--font-alkalami)]">
              My Profile
            </h3>
            <p className="mt-2 text-gray-600">
              Manage your account information.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
