-- Endurece a segurança de pedidos e do acesso admin.

-- 1) Pedidos só são criados pelo servidor (submitOrder usa a service role, que
--    calcula o preço a partir do produto). A policy antiga deixava qualquer
--    visitante inserir pelo REST um pedido com o valor que quisesse.
drop policy if exists "Anyone can place order" on public.product_orders;
revoke insert on public.product_orders from anon, authenticated;

-- 2) Admin só altera a entrega. O Supabase dá UPDATE em todas as colunas por
--    padrão; sem este revoke, a policy de update liberava mudar status de
--    pagamento e valor, sem passar pela auditoria.
revoke update on public.product_orders from anon, authenticated;
grant update (delivery_status, delivered_at) on public.product_orders to authenticated;

-- 3) Papel de admin e de presidente exigem e-mail confirmado, e acompanham a
--    troca de e-mail da conta (admin_emails é a fonte da verdade).
create or replace function public.is_site_owner()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.site_owners o join auth.users u on lower(u.email) = o.email
    where u.id = auth.uid() and u.email_confirmed_at is not null
  )
$$;

create or replace function public.grant_atletica_admin()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.email_confirmed_at is not null
     and exists (select 1 from public.admin_emails where email = lower(new.email)) then
    insert into public.user_roles(user_id, role) values (new.id, 'admin') on conflict do nothing;
  elsif tg_op = 'UPDATE' then
    delete from public.user_roles where user_id = new.id and role = 'admin';
  end if;
  return new;
end $$;

drop trigger if exists on_auth_user_admin_update on auth.users;
create trigger on_auth_user_admin_update
  after update of email, email_confirmed_at on auth.users
  for each row execute function public.grant_atletica_admin();

create or replace function public.sync_admin_email()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    insert into public.user_roles(user_id, role)
      select id, 'admin' from auth.users
      where lower(email) = new.email and email_confirmed_at is not null
      on conflict do nothing;
    return new;
  else
    -- Recalcula em vez de casar pelo e-mail removido: pega também quem trocou de e-mail.
    delete from public.user_roles r
      where r.role = 'admin'
        and not exists (
          select 1 from auth.users u
          join public.admin_emails a on a.email = lower(u.email)
          where u.id = r.user_id and u.email_confirmed_at is not null
        );
    return old;
  end if;
end $$;
