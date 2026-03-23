"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "@/api/auth";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    getCurrentUser()
      .then((user) => {
        if (user) {
          router.replace("/dashboard");
        } else {
          setReady(true);
        }
      })
      .catch(() => {
        setReady(true);
      });
  }, [router]);

  if (!ready) return null;

  return <>{children}</>;
}
