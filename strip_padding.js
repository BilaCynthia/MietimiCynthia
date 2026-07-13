const fs = require('fs');
const path = require('path');

function replaceInDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceInDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.jsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Specifically target container elements that also have px-4 md:px-6
      const original = content;
      content = content.replace(/className="([^"]*)container([^"]*)px-4 md:px-6([^"]*)"/g, 'className="$1container$2$3"');
      content = content.replace(/className="([^"]*)px-4 md:px-6([^"]*)container([^"]*)"/g, 'className="$1$2container$3"');
      
      // Also clean up any double spaces left behind
      content = content.replace(/className="([^"]*)  ([^"]*)"/g, 'className="$1 $2"');
      
      if (content !== original) {
        fs.writeFileSync(fullPath, content);
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

replaceInDir('./app');
replaceInDir('./components');
console.log("Done");
