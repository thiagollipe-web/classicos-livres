import { Suspense } from "react";
import { catalog, categories, origins } from "@/data/catalog";
import { Library } from "@/components/Library";

export const metadata = { title: "Biblioteca" };

export default function Page() {
  return <Suspense><Library books={catalog} categories={categories} origins={origins} /></Suspense>;
}
