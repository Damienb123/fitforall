import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="flex justify-between p-6">
        <h1 className="text-2xl font-bold">
          FitForAll
        </h1>

        <Link href="/dashboard">
          Dashboard
        </Link>
      </nav>

      <section className="flex flex-col items-center
      justify-center px-6 py-32 text-center">

        <h2 className="text 5xl font-bold">
          Measurements made accessible.
        </h2>

        <p className="mt-6 max-w-xl text-gray-600">
          Take control of your measurements,
          find better-fitting clothing, and reduce
          unneccessary material waste.
        </p>

        <Link 
          href="/measurements"
          className="mt-8 rounded-lg bg-black
          px-6 py-3 text-white hover:bg-gray-800"
        >
          Get Started
        </Link>
      </section>
    </main>

  );
}
