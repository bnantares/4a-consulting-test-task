import HeaderWithTimer from "@/components/HeaderWithTimer";
import TariffsSection from "@/components/TariffsSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-800 font-sans">
      <HeaderWithTimer />
      <TariffsSection />
    </div>
  );
}
