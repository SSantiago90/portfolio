"use client";

import { useRef, useState } from "react";
import Tag from "../ui/tag";
import { Button } from "../ui/button";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { Link as LinkIcon } from "lucide-react";
import Image from "next/image";
import { Collapsible, CollapsibleButton } from "../ui/collapsible";

import { dictionaries, type Locale } from "@/data/locales";

export default function ProjectDetail({
  item,
  order,
  locale = "en",
  sansDescription = false,
}: {
  item: {
    title: string;
    description: string[];
    tags?: Array<{ type: string; color: string }>;
    type: string;
    github?: Array<{ url: string; label: string }>;
    url?: string;
    img?: string;
  };
  order: number;
  locale?: Locale;
  sansDescription?: boolean;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [failedImage, setFailedImage] = useState<string>();
  const preview = item.img !== failedImage ? item.img : undefined;
  const initialLoad = useRef(true);
  const { project: copy } = dictionaries[locale];

  const titleClass = `text-2xl font-bold uppercase opacity-90 tracking-widest dark:text-pink-500 text-pink-600 hover:underline`;

  return (
    <li
      className="mb-8 animate-fade-in relative overflow-hidden"
      style={{ animationDelay: `${(order + 1) * 420}ms` }}
    >
      <div className="flex justify-between items-center">
        {item.url ? <a href={item.url} target="_blank" rel="noopener noreferrer">
          <div className="flex gap-2 items-center ">
            <h2 className={titleClass}>{item.title}</h2>
            <LinkIcon
              className="inline dark:text-pink-500 text-pink-600"
              size={20}
            />
          </div>
        </a> : <h2 className={titleClass}>{item.title}</h2>}

        <CollapsibleButton
          className="text-pink-500 dark:text-pink-500"
          onCollapse={() => setCollapsed((previous) => !previous)}
          collapsed={collapsed}
        />
      </div>
      <div className="mb-5 animate-show">
        <p className="text-sm font-semibold opacity-80">{item.type}</p>
      </div>
      <Collapsible className="pb-2" collapsed={collapsed}>
        <div className="flex flex-row between gap-8 min-h-[220px]">
          {preview && <div
            style={{
              position: "absolute",
              right: "10%",
              top: "0%",
            }}
            className="image-container animate-show md:block hidden"
          >
            <div
              className="image-mask"
              style={{ display: collapsed ? "none" : "block" }}
            >
              <Image
                style={{
                  borderRadius: "5px",
                }}
                width="220"
                height="360"
                alt={`${item.title} ${copy.image}`}
                className="object-cover object-top"
                src={preview}
                onError={() => setFailedImage(preview)}
              />
            </div>
          </div>}

          <div className="project-details">
            <ul className={"list-disc pl-6 mt-4 max-w-[520px] " + (sansDescription ? "font-main" : "font-secondary")}>
              {item.description.map((desc, index) => (
                <li
                  key={desc}
                  className="font-light mb-2 text-sm text-zinc-600 dark:text-zinc-300 animate-show"
                  style={{
                    animationDelay: initialLoad.current
                      ? `${(order + 1) * 500 + index * 300}ms`
                      : `${index * 140}ms`,
                  }}
                >
                  {desc}
                </li>
              ))}
            </ul>
            {!!item.tags?.length && <div className="mt-8 flex gap-2 max-w-[420px] flex-wrap">
              {item.tags.map((tag) => (
                <Tag key={tag.type} color={tag.color} type="slashed">
                  {tag.type}
                </Tag>
              ))}
            </div>}
            {(!!item.github?.length || item.url) && <div className="mt-10 flex align-middle gap-4 animate-show">
              {item.github?.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold"
                >
                  <Button variant="outlined">
                    <SiGithub />
                    {item.github?.length === 1 ? copy.github : repo.label}
                  </Button>
                </a>
              ))}


              {item.url && (
                <div>
                  <Button asChild variant="outlined" className="font-semibold">
                    <a href={item.url} target="_blank" rel="noopener noreferrer">
                      <LinkIcon />
                      {copy.demo}
                    </a>
                  </Button>
                </div>
              )}
            </div>}
          </div>
        </div>
      </Collapsible>
    </li>
  );
}
