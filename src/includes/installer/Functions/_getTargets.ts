import * as path from 'path';

import getAppRoot from './_getAppRoot';

function getTargets(): Array<[location: string, name: string]> {
  return [
    [
      path.join(getAppRoot(), 'out', 'vs', 'workbench'),
      'workbench.desktop.main.css',
    ],
    [
      path.join(getAppRoot(), 'out', 'vs', 'sessions'),
      'sessions.desktop.main.css',
    ],
  ];
}

export default getTargets;
