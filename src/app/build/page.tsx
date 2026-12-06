import { ButtonLink } from "@/components/ButtonLink";
import { Heading } from "@/components/Heading";
import { Logo } from "@/components/Logo";
import Link from "next/link";
import React from "react";

import { CustomizerControlsProvider } from "./context";
import { customizerSettings } from "@/data/customizer";
import Preview from "./Preview";
import Controls from "./Controls";
import Loading from "./Loading";
import { DefaultsFromUrl } from "./DefaultsFromUrl";

export default function Page() {
  const { wheels, decks, metals } = customizerSettings;

  const wheelTextureURLs = wheels
    .map((texture: import("@/data/types").CustomizerWheel) => texture.texture.url)
    .filter((url: string | undefined): url is string => Boolean(url));
  const deckTextureURLs = decks
    .map((texture: import("@/data/types").CustomizerDeck) => texture.texture.url)
    .filter((url: string | undefined): url is string => Boolean(url));

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <CustomizerControlsProvider
        defaultWheel={wheels[0]}
        defaultDeck={decks[0]}
        defaultTruck={metals[0]}
        defaultBolt={metals[0]}
      >
        <DefaultsFromUrl wheels={wheels} decks={decks} metals={metals} />
        <div className="relative aspect-square shrink-0 bg-[#3a414a] lg:aspect-auto lg:grow">
          <div className="absolute inset-0">
            <Preview
              deckTextureURLs={deckTextureURLs}
              wheelTextureURLs={wheelTextureURLs}
            />
          </div>

          <Link href="/" className="absolute left-6 top-6">
            <Logo className="h-12 text-white" />
          </Link>
        </div>
        <div className="grow bg-texture bg-zinc-900 text-white ~p-4/6 lg:w-96 lg:shrink-0 lg:grow-0">
          <Heading as="h1" size="sm" className="mb-6 mt-0">
            Build your board
          </Heading>
          <Controls
            wheels={wheels}
            decks={decks}
            metals={metals}
            className="mb-6"
          />
          <ButtonLink href="" color="lime" icon="plus">
            Add to cart
          </ButtonLink>
        </div>
      </CustomizerControlsProvider>
      <Loading />
    </div>
  );
}
