create table trades (
  id bigint generated always as identity primary key,
  asset text not null,
  type text not null,
  amount numeric not null,
  price numeric not null,
  created_at timestamp with time zone default now()
);