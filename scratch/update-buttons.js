const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else {
      results.push(file);
    }
  });
  return results;
}

const files = walk('src');
let updatedCount = 0;

files.forEach(file => {
  if (file.endsWith('.tsx') || file.endsWith('.ts')) {
    let content = fs.readFileSync(file, 'utf8');
    let updated = content;

    // Replace rounded-full or rounded on buttons / CTA links with rounded-lg
    // Check elements with Button, Link, or button tags or CTA classes
    updated = updated.replace(/className=(["'])(.*?)\1/g, (fullMatch, quote, classStr) => {
      // If this contains button styling or px- py- CTA button pattern
      if (
        classStr.includes('px-') ||
        classStr.includes('py-') ||
        classStr.includes('btn') ||
        classStr.includes('Button') ||
        classStr.includes('shadow-gold')
      ) {
        // Replace rounded-full or rounded with rounded-lg unless it's a small badge/avatar
        if (!classStr.includes('w-2 h-2') && !classStr.includes('w-3 h-3') && !classStr.includes('w-[#') && !classStr.includes('rounded-full bg-emerald')) {
          classStr = classStr.replace(/\brounded-full\b/g, 'rounded-lg');
          classStr = classStr.replace(/\brounded\b/g, 'rounded-lg');
        }
      }
      return `className=${quote}${classStr}${quote}`;
    });

    if (content !== updated) {
      fs.writeFileSync(file, updated);
      console.log('Updated button radius in:', file);
      updatedCount++;
    }
  }
});

console.log('Total files updated with rounded-lg buttons:', updatedCount);
