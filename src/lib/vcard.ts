import { UniTouchUser } from "@/types/user";

export function generateVCard(user: UniTouchUser): string {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${user.full_name}`,
    user.job_title ? `TITLE:${user.job_title}` : "",
    user.company_name ? `ORG:${user.company_name}` : "",
    user.phone ? `TEL:${user.phone}` : "",
    user.email ? `EMAIL:${user.email}` : "",
    user.website_link ? `URL:${user.website_link}` : "",
    user.address ? `ADR:;;${user.address};;;;` : "",
    user.profile_image ? `PHOTO;VALUE=URI:${user.profile_image}` : "",
    "END:VCARD",
  ]
    .filter(Boolean)
    .join("\n");
}

export function downloadVCard(user: UniTouchUser) {
  const vcard = generateVCard(user);
  const blob = new Blob([vcard], { type: "text/vcard" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${user.username}.vcf`;
  a.click();
  URL.revokeObjectURL(url);
}
