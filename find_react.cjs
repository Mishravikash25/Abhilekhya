const fs = require('fs');
const path = require('path');

function findUnusedReactImports(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            findUnusedReactImports(fullPath);
        } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
            const content = fs.readFileSync(fullPath, 'utf8');
            if (content.match(/import React\b.*from\s+['"]react['"]/)) {
                // Check if React is used (React.FC, React.useState, etc or just React)
                // We strip the import line and see if 'React' appears again.
                const stripped = content.replace(/import React\b.*from\s+['"]react['"];?/g, '');
                if (!stripped.match(/\bReact\b/)) {
                    console.log(fullPath);
                }
            }
        }
    }
}

findUnusedReactImports(path.join(__dirname, 'src'));
