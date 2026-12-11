-- Private shelf: books owned but not read yet. Only read books are public.
-- Existing rows are all read books; new rows default to 'owned', so a mistake hides a book instead of publishing it.
alter table public.books add column if not exists status text not null default 'read';
alter table public.books alter column status set default 'owned';

alter table public.books drop constraint if exists books_status_check;
alter table public.books add constraint books_status_check check (status in ('read', 'owned'));

-- year = year read: an unread book has none
alter table public.books drop constraint if exists books_owned_no_year;
alter table public.books add constraint books_owned_no_year check (status = 'read' or year is null);

-- The publishable key can query the table directly, so the filter must be in RLS, not only in the page code.
drop policy if exists "Public read books" on public.books;
create policy "Public read books" on public.books for select to anon, authenticated using (status = 'read');

-- English, for the few books read in English.
alter table public.books drop constraint if exists books_lang_check;
alter table public.books add constraint books_lang_check check (lang in ('it', 'fr', 'en'));
