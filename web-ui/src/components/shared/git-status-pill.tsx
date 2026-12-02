// Agent-reported publication state for a task: is this card's work committed, and was it pushed?
//
// The value is the `GIT_STATUS:` marker from the task status protocol, i.e. a self-report — Kanban
// never probes git for it. A task that never reported a marker renders nothing rather than a
// guess, so the pill only ever says what the agent claimed.
import { CloudUpload, GitCommitHorizontal, type LucideIcon } from "lucide-react";

import { cn } from "@/components/ui/cn";
import type { RuntimeTaskGitStatus } from "@/runtime/types";

interface GitStatusDisplay {
	label: string;
	icon: LucideIcon;
	className: string;
	title: string;
}

const GIT_STATUS_DISPLAY: Record<RuntimeTaskGitStatus, GitStatusDisplay> = {
	uncommitted: {
		label: "Uncommitted",
		icon: GitCommitHorizontal,
		className: "border-status-orange/30 bg-status-orange/10 text-status-orange",
		title: "The agent reports changes in this task's worktree that are not committed yet.",
	},
	committed: {
		label: "Committed",
		icon: GitCommitHorizontal,
		className: "border-status-blue/30 bg-status-blue/10 text-status-blue",
		title: "The agent reports the work is committed on the task branch, but not pushed yet.",
	},
	pushed: {
		label: "Pushed",
		icon: CloudUpload,
		className: "border-status-green/30 bg-status-green/10 text-status-green",
		title: "The agent reports the work is committed and pushed to origin.",
	},
};

export interface GitStatusPillProps {
	status: RuntimeTaskGitStatus | null | undefined;
	className?: string;
}

export function GitStatusPill({ status, className }: GitStatusPillProps): React.ReactElement | null {
	if (!status) {
		return null;
	}
	const display = GIT_STATUS_DISPLAY[status];
	const Icon = display.icon;
	return (
		<span
			title={display.title}
			className={cn(
				"inline-flex items-center gap-1 whitespace-nowrap rounded-md border px-1.5 py-0.5 text-xs",
				display.className,
				className,
			)}
		>
			<Icon size={12} className="shrink-0" />
			<span>{display.label}</span>
		</span>
	);
}
