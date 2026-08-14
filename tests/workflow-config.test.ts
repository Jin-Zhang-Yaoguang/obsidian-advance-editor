import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const repositoryRoot = process.cwd();

function read(relativePath: string): string {
	return readFileSync(join(repositoryRoot, relativePath), 'utf8');
}

describe('AI development configuration', () => {
	it('uses the stable project identity across release metadata', () => {
		const manifest = JSON.parse(read('manifest.json')) as {
			id: string;
			name: string;
			version: string;
		};
		const packageMetadata = JSON.parse(read('package.json')) as {
			name: string;
			version: string;
		};

		expect(manifest).toMatchObject({
			id: 'obsidian-advance-editor',
			name: 'Obsidian Advance Editor',
			version: '0.1.0',
		});
		expect(packageMetadata).toMatchObject({
			name: 'obsidian-advance-editor',
			version: '0.1.0',
		});
	});

	it('defines narrow custom agents with artifact-oriented instructions', () => {
		const agentsDirectory = join(repositoryRoot, '.codex', 'agents');
		const agentFiles = readdirSync(agentsDirectory).filter((file) =>
			file.endsWith('.toml'),
		).sort();

		expect(agentFiles).toEqual([
			'obsidian-architect.toml',
			'obsidian-engineer.toml',
			'product-manager.toml',
			'qa-reviewer.toml',
			'ux-reviewer.toml',
		]);

		for (const agentFile of agentFiles) {
			const content = read(`.codex/agents/${agentFile}`);
			expect(content).toMatch(/^name = "[a-z_]+"/m);
			expect(content).toContain('description = "');
			expect(content).toContain('developer_instructions = """');
			expect(content).toContain('docs/ai-development.md');
			expect(content).not.toContain('TODO');
		}
	});

	it('defines focused repository skills without placeholders', () => {
		const skills = [
			'define-feature',
			'design-feature',
			'implement-feature',
			'investigate-bug',
			'verify-feature',
		];

		for (const skill of skills) {
			const content = read(`.agents/skills/${skill}/SKILL.md`);
			expect(content).toMatch(new RegExp(`^---\\nname: ${skill}\\n`));
			expect(content).toContain('description:');
			expect(content).not.toContain('TODO');
		}
	});

	it('defines the compact handoff contract and required feature artifacts', () => {
		const contract = read('docs/ai-development.md');

		for (const field of [
			'feature:',
			'stage:',
			'status:',
			'artifacts:',
			'decisions:',
			'open_questions:',
			'risks:',
			'next:',
		]) {
			expect(contract).toContain(field);
		}

		for (const artifact of [
			'`brief.md`',
			'`prd.md`',
			'`design.md`',
			'`tasks.md`',
			'`test-plan.md`',
			'`implementation.md`',
			'`qa-report.md`',
			'`ux-review.md`',
			'`acceptance.md`',
		]) {
			expect(contract).toContain(artifact);
		}
	});
});
