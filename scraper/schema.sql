create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  url text not null unique,
  title text not null,
  summary text not null default '',
  body_text text,
  body_source text not null default 'teaser_only',
  image_url text,
  source_id text not null,
  source_name text not null,
  published_at timestamptz not null,
  bias_score float8 not null,
  credibility_score float4 not null default 70,
  category text not null default 'General',
  scraped_at timestamptz not null default now()
);

alter table articles add column if not exists body_text text;
alter table articles add column if not exists body_source text not null default 'teaser_only';
alter table articles add column if not exists credibility_score float4 not null default 70;

create index if not exists articles_published_at_idx on articles (published_at desc);
create index if not exists articles_source_id_idx on articles (source_id);
create index if not exists articles_bias_score_idx on articles (bias_score);
create index if not exists articles_credibility_score_idx on articles (credibility_score);

alter table articles enable row level security;

create policy "Public read access"
  on articles for select
  using (true);
