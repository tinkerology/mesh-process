import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

import { STLFile } from '../stlfile';

test('readSTLFile reads an ASCII STL with a UTF-8 solid name', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mesh-process-'));
    const file = path.join(dir, 'umlaut.stl');
    fs.writeFileSync(
        file,
        'solid Würfel\n' +
        'facet normal 0 0 1\n' +
        ' outer loop\n' +
        '  vertex 0 0 0\n' +
        '  vertex 1 0 0\n' +
        '  vertex 0 1 0\n' +
        ' endloop\n' +
        'endfacet\n' +
        'endsolid Würfel\n'
    );

    const mesh = new STLFile().readSTLFile(file);

    expect(mesh.triangles.length).toBe(1);
});
