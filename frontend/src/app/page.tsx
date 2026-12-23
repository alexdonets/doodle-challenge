import { UpgradeButton } from "@/components/UpgradeButton";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">My Doodles</h1>
        <UpgradeButton />
      </header>
    </main>
  );
}
