-- Migration: 20261122104450_merge_algorithm_browse_tracks.sql
-- Created by `npm run new-migration -- merge_algorithm_browse_tracks`

-- Join the browse tracks while retaining the catalog courses, checkpoints, and
-- learner records that use the original topic IDs.
with destination as (
  select algorithms.id, coalesce(max(membership.sort_order), -1) as last_position
  from public.browse_tracks algorithms
  left join public.browse_track_categories membership on membership.track_id = algorithms.id
  where algorithms.id = 'algorithms' and algorithms.archived_at is null
  group by algorithms.id
),
append_categories as (
  select destination.id as track_id, membership.category_id,
         destination.last_position + row_number() over (
           order by membership.sort_order, membership.category_id
         ) as sort_order
  from destination
  join public.browse_tracks patterns
    on patterns.id = 'algorithm-patterns' and patterns.archived_at is null
  join public.browse_track_categories membership on membership.track_id = patterns.id
  where not exists (
    select 1
    from public.browse_track_categories existing
    where existing.track_id = destination.id and existing.category_id = membership.category_id
  )
)
insert into public.browse_track_categories (track_id, category_id, sort_order)
select track_id, category_id, sort_order from append_categories
on conflict (track_id, category_id) do nothing;

update public.browse_tracks
set archived_at = now(), updated_at = now()
where id = 'algorithm-patterns' and archived_at is null
  and exists (
    select 1 from public.browse_tracks where id = 'algorithms' and archived_at is null
  );
