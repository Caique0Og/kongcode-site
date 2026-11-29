import { createFileRoute } from "@tanstack/react-router";
import { AdminSection } from "@/components/atletica/admin-section";
import { otherProductsQuery, formatPrice, PRODUCT_CATEGORIES } from "@/lib/content";
export const Route = createFileRoute("/adminatletica/produtos")({
  component: () => (
    <AdminSection
      table="products"
      title="Produtos"
      query={otherProductsQuery}
      titleKey="name"
      imageKey="images"
      subtitle={(r: any) =>
        `${r.category} · ${formatPrice(r.price == null ? null : Number(r.price)) ?? "Sem preço"}`
      }
      fields={[
        { key: "name", label: "Nome do produto", type: "text", required: true },
        {
          key: "category",
          label: "Categoria",
          type: "select",
          options: PRODUCT_CATEGORIES,
          required: true,
        },
        { key: "images", label: "Imagens", type: "images", required: true },
        { key: "description", label: "Descrição", type: "textarea", required: true },
        { key: "price", label: "Preço (R$)", type: "number", required: true },
        {
          key: "colors",
          label: "Cores/Modelos/Sabores (opcional)",
          type: "list",
          placeholder: "Ex.: Azul",
        },
        {
          key: "sizes",
          label: "Tamanhos (opcional, ex.: 300 ml, 500 ml)",
          type: "list",
          placeholder: "Ex.: 500 ml",
        },
        { key: "order_url", label: "Link de compra/pedido (opcional)", type: "url" },
      ]}
    />
  ),
});
