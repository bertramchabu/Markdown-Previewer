const defaultMarkdown = `# Welcome to Markdown Previewer

## Features

- **Bold** and *italic* text
- \`inline code\` and code blocks
- Tables, blockquotes, and more!

## Code Example

\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}
console.log(greet('World'));
\`\`\`

## Table

| Name       | Role       | Language   |
|------------|------------|------------|
| Alice      | Frontend   | JavaScript |
| Bob        | Backend    | Python     |
| Carol      | DevOps     | Bash       |

## Blockquote

> "First, solve the problem. Then, write the code." — John Johnson

---

Start editing on the **left** to see the preview update live on the **right**!
`;

const editor = document.getElementById('editor');
const preview = document.getElementById('preview');

function updatePreview() {
  preview.innerHTML = marked.parse(editor.value);
}

function clearAll() {
  if (confirm('Clear all content?')) {
    editor.value = '';
    updatePreview();
  }
}

function copyMarkdown() {
  navigator.clipboard.writeText(editor.value).then(() => {
    alert('Markdown copied to clipboard!');
  });
}

editor.value = defaultMarkdown;
updatePreview();
