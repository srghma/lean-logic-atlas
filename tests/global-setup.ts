import { execFileSync } from 'node:child_process';

export default function globalSetup(): void {
	execFileSync('just', ['catalogue'], { stdio: 'inherit' });
}
