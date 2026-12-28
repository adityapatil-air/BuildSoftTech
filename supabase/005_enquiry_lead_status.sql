-- Adds the lead stages Follow-up and Converted to enquiries.
-- Run once in the Supabase SQL editor after 003 and 004. Safe to re-run; keeps all rows.

alter table public.enquiries drop constraint if exists enquiries_status_check;
alter table public.enquiries add constraint enquiries_status_check
  check (status in ('new', 'contacted', 'follow_up', 'converted', 'closed'));

notify pgrst, 'reload schema';
