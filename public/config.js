// Elle For Women – collegamento al database Supabase (progetto elle-for-women, Frankfurt).
// La chiave "anon" è pubblica per natura: i permessi veri sono nel database (RLS).
window.ELLE_CONFIG = {
  supabaseUrl: "https://vwojybenotbugxmltvtj.supabase.co",
  supabaseKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ3b2p5YmVub3RidWd4bWx0dnRqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgwNjM5MzcsImV4cCI6MjExMzYzOTkzN30.AEzhPt_oP-4UGhECR7nA-WB8sYpqbuQsAZAnULg_fgk",
  stripe: false,           // diventa true quando colleghiamo Stripe
  refreshSeconds: 15
};
