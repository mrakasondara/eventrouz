import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
export default function NotFound() {
  return (
    <section className="flex flex-col gap-3 justify-center items-center px-20 py-40 h-screen font-jakarta bg-[url('/images/pattern.avif')] bg-repeat bg-center">
      <p className="flex flex-col items-center gap-1 md:gap-2 py-1 px-2 uppercase md:flex-row md:items-start font-medium border-3 bg-blue shadow-[4px_4px_0px_0px_#323232] text-center">
        <Info size={22} strokeWidth={2} /> 404 - Rute tidak ditemukan
      </p>
      <div className="mt-4 flex flex-col gap-1 text-5xl md:text-7xl font-bold uppercase">
        <h1>nyasar</h1>
        <p className="pt-5 pl-5 bg-yellow-400 border-3 shadow-[4px_4px_0px_0px_#323232]">
          bang?
        </p>
      </div>
      <h3 className="mt-3 text-center md:text-start text-xl md:text-2xl uppercase p-3 font-bold bg-white border-3 shadow-[4px_4px_0px_0px_#323232]">
        halaman ini gak punya tiket masuk.
      </h3>
      <p className="hidden md:block mt-2 font-semibold md:w-1/2 text-center">
        URL yang kamu tuju sudah kedaluwarsa, salah ketik, atau acaranya memang
        tidak pernah ada di jadwal kami. Daripada tertahan di depan gerbang
        kosong, langsung balik arah atau cari panggung lain.
      </p>
      <div className="flex flex-col md:flex-row gap-2 mt-5">
        <Link href="/">
          <Button
            variant="brutalism"
            size="lg"
            className="text-lg bg-yellow-400 hover:bg-yellow-300 uppercase font-bold"
          >
            <ArrowLeft
              size={25}
              style={{ width: 25, height: 25 }}
              strokeWidth={2}
            />
            Balik ke beranda
          </Button>
        </Link>
        <Link href="/events">
          <Button
            variant="brutalism"
            size="lg"
            className="text-lg hover:bg-blue uppercase font-bold"
          >
            Cek semua event
            <ArrowUpRight
              size={25}
              style={{ width: 25, height: 25 }}
              strokeWidth={2}
            />
          </Button>
        </Link>
      </div>
    </section>
  );
}
