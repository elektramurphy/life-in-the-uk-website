import Image from "next/image";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center">
        <Image
          src="/homepage-logo.svg"
          alt="Life in the UK Test Logo"
          width={250}
          height={50}
          priority
        />
        <h1 className="text-2xl text-center font-bold ">Life in the UK Test App - Coming soon!</h1>
        <h2 className="text-lg text-center">
          A gamified app to help you prepare for the Life in the UK Test. <br />{" "}
          Practice with mock questions, track your progress, and get exam ready.
        </h2>
      </main>
    </div>
  );
}
