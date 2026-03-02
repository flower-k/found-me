import { Navbar } from "./Navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#fcfdff] ">
      <Navbar />
      <main className="container mx-auto">
        {children}
      </main>
    </div>
  );
}