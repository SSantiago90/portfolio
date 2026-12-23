"use client";

import { useForm, ValidationError } from "@formspree/react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Pencil, Send } from "lucide-react";
import { useState } from "react";

import { dictionaries, type Locale } from "@/data/locales";

export default function ContactForm({ locale = "en" }: { locale?: Locale }) {
  const { contact } = dictionaries[locale];
  const [state, handleSubmit] = useForm("xkgjzdpn");
  const [isHover, setIsHover] = useState(false);

  return (
    <Dialog>
      <div className="flex items-center gap-1 flex-wrap py-2">
        <p className="text-md font-main">{contact.or} </p>
        <DialogTrigger
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
          asChild
          className="flex items-center gap-1  text-gradient-hover"
        >
          <p
            className={`text-md font-main dark:decoration-white  dark:hover:decoration-white hover:underline decoration-dashed underline-offset-8 cursor-pointer`}
          >
            <strong>{contact.text}</strong>
            <Pencil
              style={{ visibility: isHover ? "visible" : "hidden" }}
              size={26}
            />
          </p>
        </DialogTrigger>
      </div>

      <DialogContent className="sm:max-w-[425px] md:max-w-[600px] font-main backdrop:blur-sm dark:bg-black/70 bg-zinc-100">
        {state.succeeded ? (
          <DialogHeader>
            <DialogTitle className="text-xl">
              {contact.thanks}
            </DialogTitle>
            <DialogDescription>
              {contact.reply}
            </DialogDescription>
          </DialogHeader>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-xl">{contact.leave}</DialogTitle>
              <DialogDescription>
                {contact.reply}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <label htmlFor="mail" className="text-right">
                  {contact.email}
                </label>
                <input
                  required
                  id="mail"
                  name="mail"
                  type="email"
                  placeholder={contact.emailPlaceholder}
                  className="col-span-3 px-2 py-1 dark:bg-zinc-800"
                />
                <ValidationError
                  prefix={contact.email}
                  field="mail"
                  errors={state.errors}
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4 text-md">
                <label htmlFor="message" className="text-right">
                  {contact.message}
                </label>
                <textarea
                  required
                  id="message"
                  name="message"
                  placeholder={contact.messagePlaceholder}
                  className="col-span-3 px-2 py-1 min-h-24 dark:bg-zinc-800"
                />
                <ValidationError
                  prefix={contact.message}
                  field="message"
                  errors={state.errors}
                />
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="secondary">
                    {contact.close}
                  </Button>
                </DialogClose>
                <Button type="submit" className="mr-2">
                  {contact.send} <Send size={20} />
                </Button>
              </DialogFooter>
            </form>
            <ValidationError errors={state.errors} />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
