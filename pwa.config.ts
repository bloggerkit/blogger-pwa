import { defineConfig } from './pwa.config';

export default defineConfig({
  // ✅ Aapka blog URL (blogspot subdomain)
  origin: 'https://taleemwaly.blogspot.com',
  
  // ✅ Blog details
  name: 'Taleemwaly',
  short_name: 'Taleemwaly',
  description: 'Matric to Master notes, past papers, guess papers for all Pakistani boards',
  
  // ✅ Theme colors (Plus UI ke hisaab se)
  theme_color: '#482dff',
  background_color: '#ffffff',
  
  // ✅ Display
  display: 'standalone',
  orientation: 'portrait',
  
  // ✅ URLs
  start_url: '/',
  scope: '/',
  
  // ✅ Home screen shortcuts (optional)
  shortcuts: [
    {
      name: 'AIOU Assignments',
      short_name: 'Assignments',
      url: '/p/aiou-assignments.html'
    },
    {
      name: 'Guess Papers',
      short_name: 'Guess',
      url: '/p/aiou-guess-paper.html'
    }
  ]
});
