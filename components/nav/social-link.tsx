import {
  IconType,
  SiGithub,
  SiGmail,
  SiLinkedin,
  SiWhatsapp,
} from "@icons-pack/react-simple-icons";

import { dictionaries, type Locale } from "@/data/locales";

export default function SocialLinks({ locale = "en", instructor = false }: { locale?: Locale; instructor?: boolean }) {
  const { contact } = dictionaries[locale];
  const links: { icon: IconType; href: string; type: string }[] = [
    {
      icon: SiGmail,
      href: contact.emailUrl,
      type: contact.email,
    },
    {
      icon: SiLinkedin,
      href: contact.linkedinUrl,
      type: contact.linkedin,
    },
    {
      icon: SiGithub,
      href: contact.githubUrl,
      type: contact.github,
    },
    {
      icon: SiWhatsapp,
      href: contact.whatsappUrl,
      type: contact.whatsapp,
    },
  ];

  return (
    <div className="mr-auto mt-2 flex w-full flex-wrap items-center gap-12">
      {links.filter((link) => !instructor || link.icon !== SiGithub).map((link) => {
        return (
          <a
            target="_blank"
            rel="noopener noreferrer"
            key={link.type}
            href={link.href}
            className="hover:text-black dark:hover:text-white text-zinc-500 dark:text-zinc-400 transition-colors duration-300"
          >
            <link.icon title={link.type} />
          </a>
        );
      })}
    </div>
  );
}
