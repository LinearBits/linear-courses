-- Install the Algorithm Patterns chapter on databases with a populated browse taxonomy.
insert into public.browse_categories
  (id, title, summary, description, icon, item_mode, curriculum_contract, sort_order)
values ('pointer-memory-class', 'Two-Pointer Memory Class', 'Infer why each pointer moves across 24 related problems.', 'Start with LCA III and linked-list intersection: switching at nil equalizes unequal paths. Then compare ordered scans, fast and slow walkers, read/write compaction, inward bounds, and string mirrors through the exact next move each reference solution makes.', 'Waypoints', 'curriculum', 'lesson-only', 67)
on conflict (id) do nothing;

insert into public.browse_category_sources (category_id, course_id, topic_ids, sort_order)
values ('pointer-memory-class', 'pointer-memory-class', array['pointer-memory-class-lessons']::text[], 0)
on conflict (category_id, course_id) do nothing;

insert into public.browse_track_categories (track_id, category_id, sort_order)
values ('algorithm-patterns', 'pointer-memory-class', 6)
on conflict (track_id, category_id) do nothing;
