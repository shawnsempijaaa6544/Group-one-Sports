const fs = require('fs');
const path = require('path');
const dir = 'c:/Users/Administrator/Desktop/Group One Sports';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const map = {
  '💰': '<i class="fa-solid fa-sack-dollar"></i>',
  '🏠': '<i class="fa-solid fa-house"></i>',
  '⚽': '<i class="fa-solid fa-futbol"></i>',
  '🏃': '<i class="fa-solid fa-person-running"></i>',
  '📱': '<i class="fa-solid fa-mobile-screen"></i>',
  '⚖': '<i class="fa-solid fa-scale-balanced"></i>',
  '💼': '<i class="fa-solid fa-briefcase"></i>',
  '🤑': '<i class="fa-solid fa-face-grin-money"></i>',
  '📋': '<i class="fa-solid fa-clipboard"></i>',
  '📦': '<i class="fa-solid fa-box"></i>',
  '🎪': '<i class="fa-solid fa-tent"></i>',
  '🌱': '<i class="fa-solid fa-seedling"></i>',
  '📈': '<i class="fa-solid fa-chart-line"></i>',
  '🗄': '<i class="fa-solid fa-folder-open"></i>',
  '🛒': '<i class="fa-solid fa-cart-shopping"></i>',
  '📉': '<i class="fa-solid fa-arrow-trend-down"></i>',
  '🏋': '<i class="fa-solid fa-dumbbell"></i>',
  '🔗': '<i class="fa-solid fa-link"></i>',
  '🎬': '<i class="fa-solid fa-clapperboard"></i>',
  '🎤': '<i class="fa-solid fa-microphone"></i>',
  '🏀': '<i class="fa-solid fa-basketball"></i>',
  '🎨': '<i class="fa-solid fa-palette"></i>',
  '🔐': '<i class="fa-solid fa-lock"></i>',
  '🤖': '<i class="fa-solid fa-robot"></i>',
  '☁': '<i class="fa-solid fa-cloud"></i>',
  '🔒': '<i class="fa-solid fa-lock"></i>',
  '🌐': '<i class="fa-solid fa-globe"></i>',
  '💳': '<i class="fa-solid fa-credit-card"></i>',
  '📡': '<i class="fa-solid fa-satellite-dish"></i>',
  '🎥': '<i class="fa-solid fa-video"></i>',
  '🏊': '<i class="fa-solid fa-person-swimming"></i>',
  '🥊': '<i class="fa-solid fa-hand-fist"></i>',
  '🎙': '<i class="fa-solid fa-microphone-lines"></i>',
  '✓': '<i class="fa-solid fa-check"></i>',
  // Handling people with modifiers, we can just replace the whole cluster if we wanted, but since they are composed of multiple chars, let's just replace the base and the rest will either be removed or left as modifiers. 
  // It's safer to just replace them explicitly.
  '👨🏾‍🦱': '<i class="fa-solid fa-user-tie"></i>',
  '👩🏿‍🦱': '<i class="fa-solid fa-user"></i>',
  '👨🏿‍💻': '<i class="fa-solid fa-user-tie"></i>',
  '👨': '<i class="fa-solid fa-user"></i>',
  '👩': '<i class="fa-solid fa-user"></i>'
};

for (const f of files) {
  let content = fs.readFileSync(path.join(dir, f), 'utf-8');
  let original = content;
  
  for (const [key, val] of Object.entries(map)) {
    content = content.split(key).join(val);
  }
  
  // Clean up any lingering skin tone / hair modifiers that were attached to replaced people emojis
  content = content.replace(/[\u{1F3FB}-\u{1F3FF}\u{200D}\u{1F9B1}]/gu, '');
  
  if (content !== original) {
    fs.writeFileSync(path.join(dir, f), content, 'utf-8');
    console.log('Updated ' + f);
  }
}
