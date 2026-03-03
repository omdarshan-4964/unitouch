"use client";

import { UniTouchUser } from "@/types/user";

export default function CTAButton({ user }: { user: UniTouchUser }) {
  function downloadVCard() {
    const lines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${user.full_name}`,
      user.job_title ? `TITLE:${user.job_title}` : null,
      user.company_name ? `ORG:${user.company_name}` : null,
      user.phone ? `TEL:${user.phone}` : null,
      user.email ? `EMAIL:${user.email}` : null,
      user.website_link ? `URL:${user.website_link}` : null,
      user.address ? `ADR:;;${user.address};;;;` : null,
      "END:VCARD",
    ]
      .filter(Boolean)
      .join("\n");

    const blob = new Blob([lines], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${user.username}.vcf`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleClick() {
    if (user.cta_button_link) {
      window.open(user.cta_button_link, "_blank");
    } else {
      downloadVCard();
    }
  }

  return (
    <button
      onClick={handleClick}
      className="w-full bg-white text-black rounded-full py-4 text-[16px] font-semibold hover:bg-white/90 transition-colors"
    >
      {user.cta_button_text || "Save Contact"}
    </button>
  );
}
