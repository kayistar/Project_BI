import { useEffect, useState } from "react";
import { FlaskConical } from "lucide-react";
import { WorkspaceShell } from "@/components/WorkspaceShell";
import { LandingPage } from "@/pages/LandingPage";

export default function App() {
  const [route, setRoute] = useState(() => location.hash.slice(1));
  const isWorkspace = /^(demo(\/[0-4])?|segmen-[0-5])$/.test(route);

  useEffect(() => {
    document.title = "NAYAKA — Lead Your Business Forward.";
    document.documentElement.lang = "id";
    const onHashChange = () => setRoute(location.hash.slice(1));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (isWorkspace || route === "beranda" || !route) {
      window.scrollTo(0, 0);
    } else {
      document.getElementById(route)?.scrollIntoView();
    }
  }, [route, isWorkspace]);

  return (
    <>
      <div className="sim-banner" role="status">
        <FlaskConical size={14} />
        <span className="sim-banner-full">
          <strong>Mode Simulasi:</strong> Menggunakan{" "}
          <em>Data Simulasi FMCG 2022 (5.020 baris transaksi, 447 pelanggan)</em> — bukan data penjualan riil
          Kalbe Nutritionals.
        </span>
        <span className="sim-banner-short">
          Data simulasi FMCG 2022 — bukan data penjualan riil Kalbe Nutritionals.
        </span>
      </div>
      {isWorkspace ? <WorkspaceShell route={route} /> : <LandingPage />}
    </>
  );
}
