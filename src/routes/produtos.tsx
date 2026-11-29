import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/atletica/category-page";
export const Route = createFileRoute("/produtos")({
  head: () => ({
    meta: [
      { title: "Produtos | KongCode" },
      {
        name: "description",
        content: "Bebidas, copos, chaveiros, broches, tirantes e outros produtos do KongCode.",
      },
      { property: "og:title", content: "Produtos | KongCode" },
      { property: "og:description", content: "Leve o KongCode com você." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <CategoryPage category="produtos" />,
});
