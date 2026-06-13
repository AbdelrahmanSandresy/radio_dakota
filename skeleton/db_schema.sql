-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.users (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  username character varying NOT NULL,
  password character varying NOT NULL,
  role character varying NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT users_pkey PRIMARY KEY (id)
);
CREATE TABLE public.songs (
  id uuid NOT NULL,
  title character varying NOT NULL,
  artist character varying NOT NULL,
  duration integer NOT NULL,
  url text NOT NULL,
  created_at timestamp with time zone NOT NULL,
  CONSTRAINT songs_pkey PRIMARY KEY (id)
);
CREATE TABLE public.playlist (
  id uuid NOT NULL,
  song_id uuid NOT NULL,
  requested_by uuid NOT NULL,
  position integer NOT NULL,
  status character varying NOT NULL,
  created_at timestamp with time zone NOT NULL,
  resolved_at timestamp with time zone,
  resolved_by uuid,
  CONSTRAINT playlist_pkey PRIMARY KEY (id),
  CONSTRAINT playlist_song_id_foreign FOREIGN KEY (song_id) REFERENCES public.songs(id),
  CONSTRAINT playlist_requested_by_foreign FOREIGN KEY (requested_by) REFERENCES public.users(id),
  CONSTRAINT playlist_resolved_by_foreign FOREIGN KEY (resolved_by) REFERENCES public.users(id)
);