-- Run in Supabase SQL Editor.
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text, phone text, created_at timestamptz default now()
);
create table public.boarding_bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  customer_name text not null, phone text not null, email text,
  dog_name text not null, breed text, age text, gender text, dog_count int default 1,
  boarding_type text not null check (boarding_type in ('AC','Non-AC')),
  check_in date not null, check_out date not null, total_days int,
  estimated_amount numeric, food_preferences text, vaccination_details text,
  special_care text, message text,
  status text not null default 'Inquiry Received' check (status in
    ('Inquiry Received','Pending Confirmation','Confirmed','Checked In','Currently Boarding','Completed','Cancelled')),
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;
alter table public.boarding_bookings enable row level security;

create policy "own profile read"   on public.profiles for select using (auth.uid() = id);
create policy "own profile write"  on public.profiles for insert with check (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id);

create policy "own bookings read"   on public.boarding_bookings for select using (auth.uid() = user_id);
-- Customers may only create inquiries, and only with the starting status.
create policy "own bookings insert" on public.boarding_bookings for insert
  with check (auth.uid() = user_id and status = 'Inquiry Received');
-- No customer update/delete policy: status changes happen only via the Supabase dashboard / service role.

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name) values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
