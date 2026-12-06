import * as path from 'path';

import { commands } from 'vscode';

import Installer, { getTargets } from './installer';
import { WorkbenchSetting } from './settings';
import error from './_error';

async function uninstall(): Promise<void> {
  try {
    for (const target of getTargets()) {
      const installer = new Installer(path.join(...target));

      await installer.uninstall();
    }

    const workbench = new WorkbenchSetting();

    await workbench.setColorTheme(undefined);

    commands.executeCommand('workbench.action.selectTheme');
  } catch (e) {
    await error(e);
  }
}

export default uninstall;
