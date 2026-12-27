import * as assert from 'assert';
import * as vscode from 'vscode';

suite('Extension Test Suite', () => {
	test('activates and registers the scenario commands', async () => {
		const extension = vscode.extensions.getExtension('cozy-harbor.runn-scenario-runner');
		assert.ok(extension, 'The extension is available in the test host.');

		await extension.activate();

		const commands = await vscode.commands.getCommands(true);
		assert.ok(commands.includes('runn-scenario-runner.activate'));
		assert.ok(commands.includes('runn-scenario-runner.runCurrentFile'));
	});
});
