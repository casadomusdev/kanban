// Prompt builders for the "capture what we learned" action-row buttons.
// These prompts are sent into the task's agent session exactly like the commit
// and PR prompts, so the agent itself decides what is worth keeping.

export type TaskKnowledgeAction = "project_memory" | "cline_rules";

export const TASK_KNOWLEDGE_ACTION_LABELS: Record<TaskKnowledgeAction, string> = {
	project_memory: "Create Project Memory",
	cline_rules: "Add to .clinerules",
};

interface BuildTaskKnowledgePromptInput {
	action: TaskKnowledgeAction;
	/** Main repo root (not the task worktree). Null when the workspace path is unknown. */
	repoPath?: string | null;
}

const MEMORY_RELATIVE_PATH = ".kanban/memory.md";

function resolveRepoRootHint(repoPath?: string | null): string {
	const trimmed = repoPath?.trim();
	if (trimmed) {
		return trimmed;
	}
	return "(unknown - resolve it with `git worktree list --porcelain` and use the checkout of the base branch)";
}

export function buildTaskKnowledgePrompt({ action, repoPath }: BuildTaskKnowledgePromptInput): string {
	const repoRoot = resolveRepoRootHint(repoPath);
	if (action === "project_memory") {
		return [
			"Update the project memory with the durable knowledge from this task.",
			"",
			`- Repository root (main checkout, not this task worktree): ${repoRoot}`,
			`- Memory file: ${repoRoot}/${MEMORY_RELATIVE_PATH}`,
			"",
			"Rules:",
			"- Keep only knowledge that helps future tasks in this repository: architecture, conventions, commands, gotchas, decisions, important file locations, and user preferences.",
			"- Skip anything task-specific, obvious from the code, or already captured in the existing memory.",
			"- Never include secrets, tokens, or raw transcripts. Keep bullets short.",
			"- Merge into the existing content: add new bullets, refine stale ones, and do not rewrite unrelated entries.",
			"",
			"Steps:",
			"1. Review what this task changed, discovered, and got wrong.",
			`2. Add 1-5 concise bullets to ${MEMORY_RELATIVE_PATH} under a fitting heading (create the file if it does not exist).`,
			"3. Report exactly what you added and where.",
		].join("\n");
	}
	return [
		"Capture the most reusable lesson from this task as Cline rules, so future agents avoid repeating the same mistake.",
		"",
		"- Write them inside this task worktree (your working directory), in `.clinerules` at its root.",
		"- `.clinerules` may be a file or a directory: append to the most relevant existing markdown file, or create a focused file such as `.clinerules/<topic>.md`.",
		"",
		"Rules:",
		"- The entry must be procedural and reusable: a how-to, an exact command sequence, a file to check first, or a pitfall to avoid.",
		"- Skip anything already covered by existing rules, docs, or obvious project structure.",
		"- Short imperative bullets with exact paths and commands. No task narrative, no secrets.",
		"- Keep the change minimal and focused on one lesson.",
		"",
		"Steps:",
		"1. Pick the single most valuable lesson from this task - something that required reading many files, a command that failed first, or a correction you received.",
		"2. Add it to the rules (create `.clinerules/<topic>.md` when nothing fits).",
		"3. Report which file you changed and the rule you added.",
	].join("\n");
}
