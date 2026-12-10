"use client";

import { Calendar, Handshake, ShieldCheck, UserPlus } from "lucide-react";
import { FloatingDock, type DockItem } from "@/components/ui/floating-dock";
import { signupUrl } from "@/data/launch";

export function PartnersDock() {
  const items: DockItem[] = [
    { title: "Club Week", icon: <Calendar className="h-full w-full" />, href: "#club-options" },
    { title: "Club Plans", icon: <ShieldCheck className="h-full w-full" />, href: "#club-plans" },
    { title: "Aftercare", icon: <Handshake className="h-full w-full" />, href: "#after-release" },
    { title: "Start Free", icon: <UserPlus className="h-full w-full" />, href: signupUrl("club"), accent: true },
  ];

  return <FloatingDock items={items} />;
}
