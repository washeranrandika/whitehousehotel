"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BrandLogo } from "@/components/ui/BrandLogo";

const schema = z.object({
  email: z.string().email("Valid email required"),
  password: z.string().min(6, "Password required"),
});
type FormData = z.infer<typeof schema>;

export default function AdminLogin() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError("");
    try {
      const result = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password. Please try again.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary to-secondary flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        
        <div className="text-center mb-10 flex flex-col items-center">
          <BrandLogo size="lg" centered />
          <p className="text-tertiary text-xs uppercase tracking-[0.3em] font-semibold mt-3">
            Admin Portal
          </p>
        </div>

        
        <div className="bg-secondary rounded shadow-lg p-8 md:p-10">
          <h2 className="font-serif text-xl font-semibold text-primary mb-2">Sign In</h2>
          <p className="text-tertiary text-sm mb-8">Access your content management dashboard</p>

          {error && (
            <div className="mb-5 p-3 bg-red-50 border border-red-200 rounded text-red-600 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-tertiary" />
                <input
                  {...register("email")}
                  type="email"
                  className="w-full pl-11 pr-4 py-3 rounded-lg border border-tertiary text-sm focus:outline-none focus:border-tertiary focus:ring-2 focus:ring-primary transition"
                  placeholder="admin@whitehousehotel.lk"
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-tertiary" />
                <input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  className="w-full pl-11 pr-11 py-3 rounded-lg border border-tertiary text-sm focus:outline-none focus:border-tertiary focus:ring-2 focus:ring-primary transition"
                  placeholder="••••••••"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full">
              Sign In to Dashboard
            </Button>
          </form>
        </div>

        <p className="text-center text-xs text-tertiary mt-6">
          White House Hotel &amp; Restaurant &copy; {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
}
