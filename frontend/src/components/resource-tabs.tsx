"use client";

import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/16/solid";
import { RESOURCE_CATEGORIES, type Resource } from "@/lib/resources";

export function ResourceTabs({ resources }: { resources: Resource[] }) {
  return (
    <TabGroup>
      <TabList className="inline-flex gap-1 rounded-full bg-slate-100 p-1">
        {RESOURCE_CATEGORIES.map((category) => (
          <Tab
            key={category}
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 focus:not-data-focus:outline-none data-focus:outline-2 data-focus:outline-sky-600 data-hover:text-slate-900 data-selected:bg-white data-selected:text-slate-900 data-selected:shadow-sm"
          >
            {category}
          </Tab>
        ))}
      </TabList>
      <TabPanels className="mt-8">
        {RESOURCE_CATEGORIES.map((category) => (
          <TabPanel key={category} className="grid gap-5 focus:outline-none sm:grid-cols-2 lg:grid-cols-3">
            {resources
              .filter((resource) => resource.category === category)
              .map((resource) => (
                <ResourceCard key={resource.href} resource={resource} />
              ))}
          </TabPanel>
        ))}
      </TabPanels>
    </TabGroup>
  );
}

function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <article className="group relative flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5 transition hover:-translate-y-0.5 hover:shadow-md">
      <p className="text-xs font-semibold tracking-wide text-sky-700 uppercase">{resource.source}</p>
      <h3 className="mt-2 text-base font-semibold text-slate-900">
        <a href={resource.href} target="_blank" rel="noopener noreferrer" className="focus-visible:outline-none">
          {/* Makes the whole card clickable */}
          <span aria-hidden="true" className="absolute inset-0 rounded-2xl group-has-focus-visible:outline-2 group-has-focus-visible:outline-sky-600" />
          {resource.title}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </h3>
      <p className="mt-2 flex-1 text-sm text-slate-600">{resource.description}</p>
      <span aria-hidden="true" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-sky-700">
        Open <ArrowTopRightOnSquareIcon className="size-4" />
      </span>
    </article>
  );
}
