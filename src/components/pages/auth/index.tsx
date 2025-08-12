"use client";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/shared/form";
import { Input } from "@/components/shared/input";
import { Button } from "@/components/shared/button";
import { loginSchema } from "@/schema/auth.schema";
import errorResponse from "@/lib/error";
import Image from "next/image";
import AuthService from "@/services/auth/auth.service";
import { InputPassword } from "@/components/shared/input-password";
import { login } from "@/lib/auth";
import { toast } from "sonner";

function AuthPage() {
  const router = useRouter();

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof loginSchema>) {
    try {
      const response = await AuthService.login(values);
      if (response.success) {
        login(response.data.token);
        toast.success("Login Berhasil");
        router.replace("/");
      }
    } catch (error: any) {
      errorResponse(error);
    }
  }

  return (
    <div className="min-h-screen flex justify-center items-center lg:justify-between lg:gap-10">
      <div className="lg:flex-1 lg:flex-col lg:gap-y-3 bg-[#B4D33499] hidden lg:flex items-center justify-center self-stretch">
        <Image
          width={500}
          height={300}
          priority
          alt={"Banner Login"}
          src={"/images/sgp-logo.png"}
          sizes="100vw"
          style={{
            width: "200px",
            height: "auto",
            filter: "brightness(0) invert(0)",
          }}
        />
        <p className="font-semibold">
          Selemat datang di Sekolah Guru Pemimpin. Admin!
        </p>
      </div>
      <div className="w-full md:max-w-[50vw] max-xl:max-w-[500px] lg:flex-1 border lg:border-none rounded-md p-3">
        <div className="flex lg:hidden justify-center mb-5 border-b lg:border-none pb-3">
          <span className="text-accent-foreground font-bold text-xl">
            Login
          </span>
        </div>
        <div className="hidden lg:flex justify-center mb-5 border-b lg:border-none pb-3">
          <span className="text-accent-foreground font-bold text-xl">
            Silakan masuk untuk mengakses Admin!
          </span>
        </div>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-3 lg:border-none border-b pb-3"
          >
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      className={cn({
                        "border-destructive": form.formState.errors.email,
                      })}
                      placeholder="Email"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <InputPassword
                      className={cn({
                        "border-destructive": form.formState.errors.password,
                      })}
                      placeholder="Password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              disabled={form.formState.isSubmitting}
              type="submit"
              className="!mt-4"
            >
              Masuk
            </Button>
          </form>
        </Form>
        <div className="flex flex-col font-bold items-center pt-3">
          <span className="text-primary  text-xl"></span>
          <p className="text-info">Pendidikan</p>
          <p className="text-accent">Cerdas App</p>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
