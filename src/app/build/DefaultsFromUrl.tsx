"use client";

import { useEffect, useState } from "react";
import { useCustomizerControls } from "./context";
import type {
  CustomizerDeck,
  CustomizerMetal,
  CustomizerWheel,
} from "@/data/types";

// Static export can't read searchParams on the server, so apply deep-link
// defaults on the client instead.
export function DefaultsFromUrl({
  wheels,
  decks,
  metals,
}: {
  wheels: CustomizerWheel[];
  decks: CustomizerDeck[];
  metals: CustomizerMetal[];
}) {
  const [params] = useState(() =>
    typeof window === "undefined"
      ? null
      : new URLSearchParams(window.location.search)
  );
  const { setWheel, setDeck, setTruck, setBolt } = useCustomizerControls();

  useEffect(() => {
    if (!params) return;
    const wheel = wheels.find((item) => item.uid === params.get("wheel"));
    const deck = decks.find((item) => item.uid === params.get("deck"));
    const truck = metals.find((item) => item.uid === params.get("truck"));
    const bolt = metals.find((item) => item.uid === params.get("bolt"));
    if (wheel) setWheel(wheel);
    if (deck) setDeck(deck);
    if (truck) setTruck(truck);
    if (bolt) setBolt(bolt);
  }, [params, wheels, decks, metals, setWheel, setDeck, setTruck, setBolt]);

  return null;
}
