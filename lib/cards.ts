import type { Card } from "@/components/site/shelf";
import { dict } from "./i18n";
import type { Lang } from "./i18n/langs";
import { href } from "./i18n/routes";

export const surfaces = ["land", "lawn", "rooms", "roof", "ar"] as const;
export const tools = ["footage", "acreage", "viewer", "converter", "earth"] as const;

/** Pictures with words or decimals in them exist once per language, made by `node scripts/cards.mjs`. */
const pictures = (lang: Lang): Record<(typeof surfaces)[number], Pick<Card, "src" | "metric" | "pos">> => {
  const own = (name: string, pos: string) => ({ src: `/app/cards/${lang}/${name}-ft.webp`, metric: `/app/cards/${lang}/${name}-m.webp`, pos });
  return {
    land: own("land", "50% 50%"),
    lawn: own("lawn", "50% 50%"),
    rooms: own("room", "0% 100%"),
    roof: own("roof", "50% 50%"),
    ar: { src: "/app/lidar-room.webp", pos: "30% 50%" },
  };
};

export const cards = (lang: Lang): Card[] => {
  const t = dict(lang);
  const picture = pictures(lang);
  return surfaces.map((page) => ({ href: href(lang, page), title: t.nav[page], text: t.cards[page], ...picture[page] }));
};
