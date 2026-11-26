"use client";
import { Suspense, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { Menu, XIcon } from "lucide-react";
import { toast } from "sonner";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import { getAccessToken } from "@/app/actions/auth";
import { EventsAPI } from "@/lib/services/api/events-api";
import { useCartStore, useSidebarStore } from "@/lib/store";
import { SearchDialog } from "./SearchDialog";
import { CartDialog } from "./cart-dialog/CartDialog";
import { successStyle } from "@/lib/toaster-styles";
import { Animations } from "@/lib/animations";

export const Header = () => {
  const pathname = usePathname();
  const { fetchCart } = useCartStore();

  const toggle = useSidebarStore((s) => s.toggle);
  const { isOpen } = useSidebarStore();

  const { data: session } = useSession();

  const initialCart = async () => {
    const token = await getAccessToken();
    fetchCart(token ?? "");
  };

  useEffect(() => {
    if (pathname === "/signin" || pathname === "/signup") return;

    Animations.headerAnimation();

    initialCart();

    const script = "https://app.sandbox.midtrans.com/snap/snap.js";
    const clientKey = process.env.MIDTRANS_CLIENT_KEY;

    const scriptElement = document.createElement("script");
    scriptElement.src = script;
    scriptElement.setAttribute("data-client-key", clientKey ?? "");
    scriptElement.type = "text/javascript";
    scriptElement.async = true;

    document.body.appendChild(scriptElement);

    return () => {
      document.body.removeChild(scriptElement);
    };
  }, [fetchCart]);

  if (pathname === "/signin" || pathname === "/signup") return;

  return (
    <header className="header flex w-full py-3 px-5 border-b-4 bg-white items-center fixed top-0 left-0 z-50">
      <div className="flex w-full items-center lg:w-3/4 mx-auto">
        <div className="flex gap-1 items-center">
          <img
            src="/images/icon.png"
            className="h-[40px] scale-200"
            alt="icon"
          />
          <h1 className="text-xl font-bold">Eventrouz</h1>
        </div>
        <div className="flex gap-2 ml-auto justify-end items-center">
          {!session && (
            <Link href="/signin" className={`${session ? "hidden" : "block"}`}>
              <Button variant="brutalism" size="sm">
                Join Us
              </Button>
            </Link>
          )}

          {session && (
            <Button
              variant="brutalism"
              className="hidden md:block bg-red-500 text-white border-black"
              size="sm"
              onClick={async () => {
                const token = await getAccessToken();
                const response = await EventsAPI.logout(token ?? "");
                if (response.success) {
                  toast.success(response.message, { style: successStyle });
                  setTimeout(() => {
                    signOut({ callbackUrl: "/signin" });
                  }, 700);
                } else {
                  signOut({ callbackUrl: "/signin" });
                }
              }}
            >
              Logout
            </Button>
          )}

          <Link
            href={pathname === "/" ? "/events" : "/"}
            className="hidden md:block"
          >
            <Button variant="brutalism" size="sm" className="bg-blue">
              {pathname === "/" ? "Cari Event" : "Beranda"}
            </Button>
          </Link>

          {session && <CartDialog />}

          <Suspense fallback={null}>
            <SearchDialog />
          </Suspense>
          <Button variant="brutalism" size="icon-sm" onClick={toggle}>
            {isOpen ? <XIcon /> : <Menu />}
          </Button>
        </div>
      </div>
    </header>
  );
};
