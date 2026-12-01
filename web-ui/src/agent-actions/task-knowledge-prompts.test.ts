import { describe, expect, it } from "vitest";

import { buildTaskKnowledgePrompt, TASK_KNOWLEDGE_ACTION_LABELS } from "@/agent-actions/task-knowledge-prompts";

describe("buildTaskKnowledgePrompt", () => {
	it("points the project-memory prompt at the repo-local memory file", () => {
		const prompt = buildTaskKnowledgePrompt({ action: "project_memory", repoPath: "/Users/rob/repo" });

		expect(prompt).toContain("/Users/rob/repo/.kanban/memory.md");
		expect(prompt).toContain("Repository root (main checkout, not this task worktree): /Users/rob/repo");
		expect(prompt).toContain("create the file if it does not exist");
		expect(prompt).toContain("Skip anything task-specific");
	});

	it("falls back to a worktree lookup when the repo root is unknown", () => {
		const prompt = buildTaskKnowledgePrompt({ action: "project_memory", repoPath: null });

		expect(prompt).toContain("git worktree list --porcelain");
		expect(prompt).not.toContain("undefined");
	});

	it("keeps the .clinerules prompt inside the task worktree", () => {
		const prompt = buildTaskKnowledgePrompt({ action: "cline_rules", repoPath: "/Users/rob/repo" });

		expect(prompt).toContain("`.clinerules`");
		expect(prompt).toContain("this task worktree");
		expect(prompt).not.toContain("memory.md");
	});

	it("exposes a label for every knowledge action", () => {
		expect(TASK_KNOWLEDGE_ACTION_LABELS.project_memory).toBe("Create Project Memory");
		expect(TASK_KNOWLEDGE_ACTION_LABELS.cline_rules).toBe("Add to .clinerules");
	});
});
