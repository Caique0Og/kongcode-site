-- Categoria do produto. "Roupa" aparece em Roupas; as demais (Bebida, Copo,
-- Chaveiro, Broche, Tirante...) aparecem na página Produtos.
alter table public.products
  add column if not exists category text not null default 'Roupa';
create index if not exists products_category_idx on public.products (category);
