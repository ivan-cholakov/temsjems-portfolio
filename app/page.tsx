import type { Metadata } from "next";
import { HomeCanvas } from "@/components/HomeCanvas";
import { personSchema, websiteSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const jsonLd = [websiteSchema(), personSchema()];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HomeCanvas />
    </>
  );
}
