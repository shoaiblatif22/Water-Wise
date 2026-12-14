import type { Metadata } from "next";
import { ResourceTabs } from "@/components/resource-tabs";
import { RESOURCES } from "@/lib/resources";

export const metadata: Metadata = {
  title: "Resources",
  description: "Articles, podcasts and talks on cold water swimming safely: safety tips, health benefits and practical advice.",
};

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold tracking-widest text-sky-700 uppercase">Resources</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">Swim safely, swim happy</h1>
        <p className="mt-4 text-lg text-slate-600">
          Want to learn more? These articles, podcasts and talks cover safety tips, health benefits and practical
          advice for cold water swimmers.
        </p>
      </header>
      <div className="mt-10">
        <ResourceTabs resources={RESOURCES} />
      </div>
    </div>
  );
}
