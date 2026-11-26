import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
export default function NotFound() {
  return (
    <section className="flex flex-col gap-3 justify-center items-center px-20 pt-40 pb-20 font-jakarta bg-[url('/public/images/pattern.avif')">
      <p className="flex gap-1 py-1 px-2 uppercase block font-medium border-3 shadow-[4px_4px_0px_0px_#323232]">
        <Info size={22} strokeWidth={2} /> 404 - Rute tidak ditemukan
      </p>
      <div className="mt-4 flex flex-col gap-1 text-7xl font-bold uppercase">
        <h1>nyasar</h1>
        <p className="pt-5 pl-5 bg-yellow-400 border-3 shadow-[4px_4px_0px_0px_#323232]">
          bang?
        </p>
      </div>
      <h3 className="mt-3 text-2xl uppercase p-3 font-bold bg-white border-3 shadow-[4px_4px_0px_0px_#323232]">
        halaman ini gak punya tiket masuk.
      </h3>
      <p className="mt-2 font-semibold w-3/4 md:w-1/2 text-center">
        URL yang kamu tuju sudah kedaluwarsa, salah ketik, atau acaranya memang
        tidak pernah ada di jadwal kami. Daripada tertahan di depan gerbang
        kosong, langsung balik arah atau cari panggung lain.
      </p>
      <div className="flex gap-2 mt-5">
        <Link href="/">
          <Button
            variant="brutalism"
            size="lg"
            className="text-lg bg-yellow-400 hover:bg-yellow-300 uppercase font-bold"
          >
            Balik ke beranda
            <ArrowLeft size={88} strokeWidth={1} />
          </Button>
        </Link>
        <Link href="/events">
          <Button
            variant="brutalism"
            size="lg"
            className="text-lg hover:bg-blue uppercase font-bold"
          >
            Cek semua event
            <ArrowUpRight size={88} strokeWidth={1} />
          </Button>
        </Link>
      </div>
    </section>
  );
}
