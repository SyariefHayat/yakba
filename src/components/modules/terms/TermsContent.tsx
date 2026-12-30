import type { ReactNode } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import { DEFAULT_TERMS_CONTENT } from "@/modules/cms/globals/TermsSettings";
import Tree from "../elements/Tree";

const renderInlineLinks = (text: string) => {
  const linkPattern = /\[([^\]]+)\]\(([^)]+)\)|Kebijakan Privasi|halaman Kontak/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(linkPattern)) {
    const [markdown, markdownLabel, markdownHref] = match;
    const index = match.index ?? 0;
    const isPrivacyLink = markdown === "Kebijakan Privasi";
    const label = markdownLabel ?? markdown;
    const href = markdownHref
      ?? (isPrivacyLink ? "/kebijakan-privasi" : "/contact");
    const safeHref = /^(https?:\/\/|mailto:|\/)/i.test(href) ? href : null;

    nodes.push(text.slice(lastIndex, index));
    nodes.push(
      safeHref ? (
        <a className="underline" href={safeHref} key={`link-${index}`}>
          {label}
        </a>
      ) : (
        label
      ),
    );
    lastIndex = index + markdown.length;
  }

  nodes.push(text.slice(lastIndex));
  return nodes;
};

const renderTermsContent = (content: string) => {
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push(
        <p key={`paragraph-${blocks.length}`}>
          {renderInlineLinks(paragraph.join(" "))}
        </p>,
      );
      paragraph = [];
    }
  };

  const flushList = () => {
    if (list.length) {
      blocks.push(
        <ul
          className="list-disc space-y-2 pl-6"
          key={`list-${blocks.length}`}
        >
          {list.map((item, index) => (
            <li key={`item-${index}`}>{renderInlineLinks(item)}</li>
          ))}
        </ul>,
      );
      list = [];
    }
  };

  for (const rawLine of content.split("\n")) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    const heading = line.match(/^#{1,6}\s+(.+)$/)?.[1]
      ?? (/^[A-Z0-9 &]+$/.test(line) ? line : null);
    if (heading) {
      flushParagraph();
      flushList();
      blocks.push(
        <h2
          className="font-heading text-xl font-bold text-[#171717] sm:text-2xl"
          key={`heading-${blocks.length}`}
        >
          {renderInlineLinks(heading)}
        </h2>,
      );
      continue;
    }

    const listItem = line.match(/^(?:[-*•]|\d+[.)])\s+(.+)$/)?.[1];
    if (listItem) {
      flushParagraph();
      list.push(listItem);
      continue;
    }

    flushList();
    paragraph.push(line);
  }

  flushParagraph();
  flushList();
  return blocks;
};

const TermsContent = async () => {
  const payload = await getPayload({ config });
  let content = DEFAULT_TERMS_CONTENT;

  try {
    const settings = await payload.findGlobal({
      slug: "terms-settings",
      overrideAccess: false,
    });
    content = settings.content || DEFAULT_TERMS_CONTENT;
  } catch (error) {
    payload.logger.error({
      err: error,
      msg: "Unable to load terms settings; showing the default terms content.",
    });
  }

  return (
    <section className="relative flex w-full items-center justify-center overflow-hidden bg-[#FFD502] px-4 pb-32 sm:pb-40 lg:pb-48">
      <div className="z-10 w-[90%] max-w-5xl rounded-3xl bg-white px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
        <h3 className="text-center font-heading text-3xl font-bold leading-tight text-[#121212] sm:text-4xl lg:text-5xl">
          Syarat &amp; Ketentuan
        </h3>

        <div className="mx-auto mt-8 max-w-4xl space-y-3 text-sm leading-7 text-[#333] [&>h2+p]:!mt-1 [&>h2+ul]:!mt-1 sm:mt-10 sm:space-y-4 sm:text-base">
          {renderTermsContent(content)}
        </div>
      </div>

      <Tree
        side="left"
        size="sm"
        className="absolute bottom-0 left-0 z-20 w-[25vw] lg:w-[20vw]"
      />
      <Tree
        side="right"
        size="sm"
        className="absolute bottom-0 right-0 z-20 w-[25vw] lg:w-[20vw]"
      />
    </section>
  );
};

export default TermsContent;
