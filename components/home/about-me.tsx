import SocialLinks from "@/components/nav/social-link";
import Divider from "../ui/divider";
import ProfileImg from "./profile-image";
import ContactForm from "./contact-form";
import { File } from "lucide-react";

import { dictionaries, type Locale } from "@/data/locales";

export default function AboutMe({ locale = "en", instructor = false }: { locale?: Locale; instructor?: boolean }) {
  const copy = dictionaries[locale];
  const profile = instructor ? copy.instructor : copy.developer;
  const resume = instructor ? copy.instructor.pdf : copy.contact.pdf;
  const subtitleSize = instructor
    ? "[@media(max-width:719px)]:!text-[clamp(0.535rem,2.72vw,1.25rem)]"
    : "[@media(max-width:719px)]:!text-[clamp(0.625rem,3.1vw,1.25rem)]";
  return (
    <div className="font-base">
      <ProfileImg />
      <h1
        style={{ animationDelay: "400ms" }}
        className="text-4xl font-heading sm:text-5xl delay-400 animate-fade-in"
      >
        {copy.name}
      </h1>
      <div
        style={{ animationDelay: "500ms" }}
        className="mt-4 mb-1 animate-write"
      >
        <p className={`uppercase mt-4 sm:text-2xl text-xl font-light tracking-widest animate-write text-gradient inline whitespace-nowrap ${subtitleSize}`}>
          {profile.subtitle}
        </p>
        <span className="dark:text-zinc-200 text-zinc-800 font-black animate-blink">
          _
        </span>
      </div>
      <div className="text-lg sm:text-lg font-secondary">
        <Divider
          className="mb-8 animate-show delay-500 sm:w-[468px] w-[392px]"
          animated={true}
        />
        <p
          className="md:w-[540px] sm:w-[468px] animate-show"
          style={{ animationDelay: "880ms" }}
        >
          {!instructor && <><strong>{copy.developer.greeting}</strong>{" "}</>}
          {profile.bio}
        </p>
        {instructor && <p className="md:w-[540px] sm:w-[468px] mt-4 text-sm font-main">{copy.instructor.proof}</p>}
        <br></br>
        <p className="text-sm font-main animate-show delay-1000">
          <a
            href={resume ?? `${copy.contact.emailUrl}?subject=${encodeURIComponent(copy.instructor.subject)}`}
            download={!!resume}
            className="hover:decoration-white decoration-white text-gradient-hover hover:underline decoration-dashed underline-offset-2 cursor-pointer"
          >
            {instructor ? (resume ? copy.instructor.resume : copy.instructor.request) : <><strong>{copy.contact.download}</strong> {copy.contact.downloadTail}</>}{" "}
            <File className="inline" size={16} />
          </a>
        </p>

        <div
          className="animate-show md:mt-16 mt-6 sm:w-[468px] w-[392px]"
          style={{ animationDelay: "1500ms" }}
        >
          <Divider
            className="animate-show delay-500 sm:w-[468px] w-[392px]"
            animated={true}
            style={{ animationDirection: "both", opacity: 0.25 }}
          />
          <div className="font-main animate-show text-sm">
            <p className="mt-1 mb-4">
              <i>{instructor ? copy.instructor.cta : copy.contact.heading}</i>
            </p>
            <SocialLinks locale={locale} instructor={instructor} />
          </div>
          <div className="mt-6">
            <ContactForm locale={locale} />
          </div>
        </div>
      </div>
    </div>
  );
}
