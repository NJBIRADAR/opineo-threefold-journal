import { Link2, Linkedin, MessageCircle, Twitter } from "lucide-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";

export function ShareControls({ title, className }: { title: string; className?: string }) {
  function url() {
    return typeof window === "undefined" ? "" : window.location.href;
  }
  function open(href: string) {
    window.open(href, "_blank", "noopener,noreferrer");
  }
  const items = [
    {
      label: "Share on X",
      icon: Twitter,
      run: () => open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url())}`),
    },
    {
      label: "Share on LinkedIn",
      icon: Linkedin,
      run: () => open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url())}`),
    },
    {
      label: "Share on WhatsApp",
      icon: MessageCircle,
      run: () => open(`https://wa.me/?text=${encodeURIComponent(`${title} — ${url()}`)}`),
    },
    {
      label: "Copy link",
      icon: Link2,
      run: async () => {
        try {
          await navigator.clipboard.writeText(url());
          toast.success("Link copied");
        } catch {
          toast.error("Couldn’t copy the link");
        }
      },
    },
  ];
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {items.map(({ label, icon: Icon, run }) => (
        <button
          key={label}
          type="button"
          onClick={() => void run()}
          aria-label={label}
          title={label}
          className="grid size-10 place-items-center rounded-full border bg-card text-foreground transition-colors hover:border-pillar hover:text-pillar-text"
        >
          <Icon className="size-4" aria-hidden />
        </button>
      ))}
    </div>
  );
}
