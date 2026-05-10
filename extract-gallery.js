const fs = require('fs');

try {
  const content = fs.readFileSync('gallery.html', 'utf8');

  // Extract CSS
  let css = '';
  const styleMatches = content.match(/<style>([\s\S]*?)<\/style>/i);
  if (styleMatches) {
    css = styleMatches[1].trim();
  }
  fs.writeFileSync('src/app/pages/gallery/gallery.css', css);

  // Extract HTML
  let bodyMatches = content.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (bodyMatches) {
    let bodyContent = bodyMatches[1];
    // Remove NAV
    bodyContent = bodyContent.replace(/<header class=\"navbar\"[^>]*>[\s\S]*?<\/header>/, '');
    // Remove FOOTER
    bodyContent = bodyContent.replace(/<footer class=\"footer\"[^>]*>[\s\S]*?<\/footer>/, '');
    // Remove scripts
    bodyContent = bodyContent.replace(/<script[^>]*>[\s\S]*?<\/script>/g, '');
    fs.writeFileSync('src/app/pages/gallery/gallery.html', bodyContent.trim());
  }

  // Extract Script
  let combinedScript = '';
  const scripts = [...content.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)];
  scripts.forEach(m => { combinedScript += m[1] + '\n'; });
  fs.writeFileSync('src/app/pages/gallery/gallery-script-temp.js', combinedScript.trim());
  
  console.log('Extraction complete');
} catch (e) {
  console.error(e);
}
