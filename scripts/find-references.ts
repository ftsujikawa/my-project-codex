import { Project, SyntaxKind } from 'ts-morph';

const project = new Project({ tsConfigFilePath: 'tsconfig.json' });
const targetSymbol = 'authMiddleware';

for (const sf of project.getSourceFiles()) {
  for (const id of sf.getDescendantsOfKind(SyntaxKind.Identifier)) {
    if (id.getText() === targetSymbol) {
      console.log(`${sf.getFilePath()}:${id.getStartLineNumber()}`);
    }
  }
}
