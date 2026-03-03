export interface UniTouchUser {
  id: string;
  username: string;
  full_name: string;
  profile_image: string | null;
  job_title: string | null;
  company_name: string | null;
  phone: string | null;
  email: string | null;
  instagram_link: string | null;
  linkedin_link: string | null;
  twitter_link: string | null;
  website_link: string | null;
  whatsapp_link: string | null;
  address: string | null;
  cta_button_text: string | null;
  cta_button_link: string | null;
  theme_preference: "dark" | "light";
  created_at: string;
}
