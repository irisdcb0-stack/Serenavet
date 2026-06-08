// Supabase configuration for client-side access
// Keep this file out of public repos if you don't want the anon key visible.

const SUPABASE_URL = 'https://wkeoihbtluucqnfdjcnp.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndrZW9paGJ0bHV1Y3FuZmRqY25wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA3OTYyMTAsImV4cCI6MjA5NjM3MjIxMH0.1EC0saDNNHaKnUIeArr-oiTIKkhtXrBlVl31maSK9qc';
const SUPABASE_CONFIGURED = SUPABASE_URL !== 'https://your-project-ref.supabase.co' && SUPABASE_ANON_KEY !== 'your-anon-public-key';

if (typeof window !== 'undefined') {
  window.SUPABASE_CONFIGURED = SUPABASE_CONFIGURED;
}

if (typeof window !== 'undefined' && window.supabase) {
  if (SUPABASE_CONFIGURED) {
    window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    console.log('Supabase client initialized');
  } else {
    console.warn('Supabase config placeholder detected. Reemplaza SUPABASE_URL y SUPABASE_ANON_KEY.');
  }
} else {
  console.warn('Supabase SDK missing — include the CDN in your HTML');
}
