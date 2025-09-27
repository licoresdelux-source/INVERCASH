import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

export const supabase = createClient(
  "https://eaatphsafdivzqimetgn.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVhYXRwaHNhZmRpdnpxaW1ldGduIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4MzUyNjQsImV4cCI6MjA3NDQxMTI2NH0.9RCkRcqW7CZDnsta8QdkmDtYXjb_0JnXEM2CWYYdQhk"
);
