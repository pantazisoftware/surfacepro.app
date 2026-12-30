"use client";

import { useRef, useSyncExternalStore } from "react";

/**
 * Visits and a few events are counted by Repora. It runs from the first page on, but keeps nothing on the device until the visitor
 * accepts. After a refusal nothing more is sent, and on later pages the script is not loaded at all.
 * Not on the dev server. All events are listed in the calls of track() and in the data-event of store-buttons.tsx.
 */
const HOST = "https://repora.ro";
const SITE = "cmyakgkzv00582el8rmqydv50";

export type Answer = "accepted" | "refused";
let answer: Answer | undefined;
let tag: HTMLScriptElement | undefined;
let started = false;

/* ---------------------------------------------------------------- Banner */

let asking = false;
const listeners = new Set<() => void>();

function ask(next: boolean) {
  asking = next;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Whether the question about cookies is on screen. */
export const useAsking = () => useSyncExternalStore(subscribe, () => asking, () => false);
/** Asks again, so an answer can be changed. */
export const askAgain = () => ask(true);

/* ---------------------------------------------------------------- Repora */

/** Reads the answer given before and starts counting, unless it was a refusal. Runs once per page load. */
export function start() {
  if (started) return;
  started = true;
  try {
    const kept = localStorage.getItem("cookies");
    if (kept === "accepted" || kept === "refused") answer = kept;
  } catch {}
  if (answer === "refused") forget();
  else load();
  if (!answer) ask(true);
}

export function reply(next: Answer) {
  answer = next;
  try {
    localStorage.setItem("cookies", next);
  } catch {}
  ask(false);
  if (next === "accepted") {
    load();
    if (window.beacon) window.beacon.persist();
    // Not running yet: it will start as for someone who had accepted before.
    else ["data-storage", "data-recognize"].forEach((name) => tag?.removeAttribute(name));
    return;
  }
  forget();
  // Without data-storage the running script goes on writing to the device. A new page load starts without it.
  if (tag && !tag.dataset.storage) window.location.reload();
}

function load() {
  if (tag || process.env.NODE_ENV !== "production") return;
  guard();
  tag = document.createElement("script");
  tag.src = `${HOST}/beacon.js`;
  tag.dataset.siteId = SITE;
  // Nothing is kept on the device. Repora recognizes the browser by its address and kind until the end of the day.
  if (answer !== "accepted") Object.assign(tag.dataset, { storage: "memory", recognize: "day" });
  document.head.append(tag);
}

/** Stands between Repora and the network, since a script that runs cannot be unloaded: after a refusal nothing gets through. */
function guard() {
  const send = window.fetch;
  window.fetch = (input, init) => {
    if (typeof input !== "string" || !input.startsWith(HOST)) return send(input, init);
    if (answer === "refused") return Promise.resolve(new Response());
    return send(input, typeof init?.body === "string" ? { ...init, body: withoutWords(init.body) } : init);
  };
}

/** Repora reports angry clicks with the words that were clicked. In the map tools those can be names out of the visitor's own file. */
function withoutWords(body: string) {
  const data = JSON.parse(body);
  return data.name === "rage_click" ? JSON.stringify({ ...data, value: null }) : body;
}

function forget() {
  for (const name of ["localStorage", "sessionStorage"] as const) {
    try {
      const store = window[name];
      Object.keys(store).filter((key) => key.startsWith("_beacon_")).forEach((key) => store.removeItem(key));
    } catch {}
  }
}

/* ---------------------------------------------------------------- Events */

/** Counts an event. Nothing personal goes in here, and nothing out of the files or fields of the tools. */
export const track = (name: string, options: { category: "store" | "tool"; label?: string }) => window.beacon?.track(name, options);

/** For the calculators: counts the first change of a field, once per opened page. */
export function useTrackUse(name: string) {
  const sent = useRef(false);
  return () => {
    if (sent.current) return;
    sent.current = true;
    track(name, { category: "tool" });
  };
}
