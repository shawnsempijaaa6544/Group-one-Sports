const fs = require('fs');
const path = require('path');
const dir = 'c:/Users/Administrator/Desktop/Group One Sports';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const map = {
  '🏆': '<i class="fa-solid fa-trophy"></i>',
  '🤝': '<i class="fa-solid fa-handshake"></i>',
  '💻': '<i class="fa-solid fa-laptop"></i>',
  '🎯': '<i class="fa-solid fa-bullseye"></i>',
  '📧': '<i class="fa-solid fa-envelope"></i>',
  '📞': '<i class="fa-solid fa-phone"></i>',
  '📍': '<i class="fa-solid fa-location-dot"></i>',
  '💬': '<i class="fa-brands fa-whatsapp"></i>',
  '🗺️': '<i class="fa-solid fa-map"></i>',
  '🗺': '<i class="fa-solid fa-map"></i>',
  '✅': '<i class="fa-solid fa-check"></i>',
  '🌍': '<i class="fa-solid fa-earth-africa"></i>',
  '🔭': '<i class="fa-solid fa-binoculars"></i>',
  '⚡': '<i class="fa-solid fa-bolt"></i>',
  '📊': '<i class="fa-solid fa-chart-column"></i>',
  '📺': '<i class="fa-solid fa-tv"></i>',
  '🎓': '<i class="fa-solid fa-graduation-cap"></i>',
  '🏟️': '<i class="fa-solid fa-building"></i>',
  '🏟': '<i class="fa-solid fa-building\"></i>',
  '<span class="social-link-icon">in</span>': '<span class="social-link-icon"><i class="fa-brands fa-linkedin-in"></i></span>',
  '<span class="social-link-icon\">𝕏</span>': '<span class="social-link-icon"><i class="fa-brands fa-x-twitter"></i></span>',
  '<span class=\"social-link-icon\">◎</span>': '<span class="social-link-icon"><i class="fa-brands fa-instagram"></i></span>',
  '<span class=\"social-link-icon\">▶</span>': '<span class=\"social-link-icon\"><i class=\"fa-brands fa-youtube\"></i></span>',
  '<span class=\"social-link-icon\">♪</span>': '<span class=\"social-link-icon\"><i class=\"fa-brands fa-tiktok\"></i></span>',
  '👨🏿‍💻': '<i class=\"fa-solid fa-user-tie\"></i>'
};

for (const f of files) {
  let content = fs.readFileSync(path.join(dir, f), 'utf-8');
  let original = content;
  
  for (const [key, val] of Object.entries(map)) {
    content = content.split(key).join(val);
  }
  
  // also find any remaining raw 𝕏, ◎, ▶, ♪ just in case
  content = content.split('𝕏').join('<i class=\"fa-brands fa-x-twitter\"></i>');
  content = content.split('◎').join('<i class=\"fa-brands fa-instagram\"></i>');
  
  if (content !== original) {
    fs.writeFileSync(path.join(dir, f), content, 'utf-8');
    console.log('Updated ' + f);
  }
}
