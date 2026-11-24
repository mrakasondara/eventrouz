"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { signIn, useSession } from "next-auth/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Mail, Lock } from "lucide-react";
import { toast } from "sonner";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Spinner } from "../ui/spinner";
import { useRouter, useSearchParams } from "next/navigation";
import { removeAccessToken } from "@/app/actions/auth";
import { errorStyle, infoStyle, successStyle } from "@/lib/toaster-styles";
import { Animations } from "@/lib/animations";

gsap.registerPlugin(useGSAP);

export const SignInForm = () => {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const { data: session, status } = useSession();

  const searchParams = useSearchParams();
  const reason = searchParams.get("reason");

  const rememberEmailKey = "remember-email";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRemember, setIsRemember] = useState("false");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (session) router.push("/profile");
    const storedEmail = localStorage.getItem(rememberEmailKey);
    if (storedEmail) setEmail(storedEmail);
    if (reason === "invalid_token") removeAccessToken();
  }, [status, router, reason]);

  const onSignIn = async (
    e: React.SubmitEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();

    setLoading(true);

    const response = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (response?.error) {
      toast.error("Email atau password salah", { style: errorStyle });
    } else {
      toast.success("Login berhasil", { style: successStyle });
      if (isRemember) {
        window.localStorage.setItem(rememberEmailKey, email);
      }
      setTimeout(() => {
        router.push("/profile");
      }, 700);
    }
  };

  useGSAP(
    () => {
      if (!formRef.current) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) return;

      Animations.authPage(formRef.current);
    },
    { scope: formRef }
  );

  return (
    <form
      ref={formRef}
      onSubmit={onSignIn}
      className="flex flex-col w-full md:w-1/2 lg:w-1/4 p-5 bg-yellow-300 -translate-y-[4px] shadow-[10px_15px_0px_0px_#323232] border-2"
    >
      <div className="flex flex-col gap-1">
        <h2 className="font-bold text-2xl font-grotesk">Welcome Back!</h2>
        <p className="text-sm font-sans">Please sign in to your account</p>
      </div>
      <div className="flex flex-col mt-4 gap-3">
        <InputGroup>
          <InputGroupInput
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            className={email ? "bg-white border-2 border-l-0 border-black" : ""}
            required
          />
          <InputGroupAddon>
            <Mail strokeWidth={4} />
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupInput
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            required
          />
          <InputGroupAddon>
            <Lock strokeWidth={4} />
          </InputGroupAddon>
        </InputGroup>
      </div>
      `{" "}
      <div className="flex gap-2 justify-between my-1 text-sm">
        <div className="flex gap-2 items-center">
          <Checkbox
            value={isRemember}
            onCheckedChange={(value) => setIsRemember(String(value))}
            id="terms-checkbox"
            name="terms-checkbox"
          />
          <span className="font-semibold">Remember me</span>
        </div>
        <Link href="" className="text-red-600 font-semibold">
          Forgot Password?
        </Link>
      </div>
      `
      <Button
        type="submit"
        variant="brutalism"
        size="lg"
        className="text-md font-bold capitalize bg-blue"
      >
        {loading && <Spinner />}
        Sign In
      </Button>
      <div className="flex flex-col items-center mt-6 border-t gap-2 relative">
        <p className="font-grotesk font-bold absolute -top-3 z-10 bg-yellow-300">
          Or login with
        </p>
        <Button
          variant="brutalism"
          size="sm"
          className="py-3 px-2 mt-5"
          onClick={() => toast.info("Coming soon", { style: infoStyle })}
        >
          <Image
            src="https://thesvg.org/icons/google/default.svg"
            alt="Google"
            width={15}
            height={15}
          />
        </Button>
      </div>
      <div className="flex bg-white -m-5 mt-5 p-2 text-sm justify-center font-semibold border-t-2">
        <p>
          Doesn&apos;t have an account?{" "}
          <Link href="/signup" className="text-red-600">
            Sign Up
          </Link>
        </p>
      </div>
    </form>
  );
};
