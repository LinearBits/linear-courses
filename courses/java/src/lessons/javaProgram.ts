/** Wraps a standalone Main class snippet with optional standard-library imports. */
export function javaProgram(body: string, imports: string[] = []): string {
  const importBlock = imports.map((name) => `import ${name};`).join('\n');
  return `${importBlock}${importBlock ? '\n\n' : ''}public class Main {
${body.replace(/^\s*\n/, '').trimEnd()}
}
`;
}
