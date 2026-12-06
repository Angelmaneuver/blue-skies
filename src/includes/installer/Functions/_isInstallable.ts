import * as path from 'path';

import { l10n } from 'vscode';

import { isWritable } from '../../utils/file';

import getTargets from './_getTargets';

function isInstallable(): void {
  let target = '';

  try {
    for (const target of getTargets()) {
      isWritable(path.join(...target));
    }
  } catch (e) {
    throw new Error(
      l10n.t(
        'You do not have the necessary write permission to run this extension. Please check the write permission for "{0}".',
        target
      )
    );
  }
}

export default isInstallable;
