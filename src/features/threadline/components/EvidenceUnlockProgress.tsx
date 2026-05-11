import React from "react";
import { Video, FileText, ClipboardList, Lock, CheckCircle2, ChevronRight } from "lucide-react";
import { Typography } from "../../../components/ui/Typography";
import { cn } from "../../../lib/utils";
import { TYPE_SCALE } from "../constants";

interface ProgressStepProps {
  icon: any;
  label: string;
  current: number;
  target: number;
}

function ProgressStep({ icon: Icon, label, current, target }: ProgressStepProps) {
  const isComplete = current >= target;
  const percentage = Math.min((current / target) * 100, 100);

  return (
    <div className="flex flex-col gap-2 min-w-[120px]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 grayscale opacity-70">
          <Icon size={12} className={cn(isComplete ? "text-success" : "text-text-secondary")} />
          <Typography variant="label-micro" className="text-text-secondary uppercase font-bold tracking-wider">{label}</Typography>
        </div>
        <Typography variant="label-micro" className={cn("font-bold tabular-nums", isComplete ? "text-success" : "text-text-primary")}>
          {current}/{target}
        </Typography>
      </div>
      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
        <div 
          className={cn("h-full transition-all duration-700 ease-out", isComplete ? "bg-success" : "bg-primary")}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

interface EvidenceUnlockProgressProps {
  sessions: number;
  assessments: number;
  documents: number;
  targetSessions?: number;
  targetAssessments?: number;
  targetDocuments?: number;
  className?: string;
}

export function EvidenceUnlockProgress({ 
  sessions, 
  assessments, 
  documents,
  targetSessions = 2,
  targetAssessments = 2,
  targetDocuments = 2,
  className 
}: EvidenceUnlockProgressProps) {
  const isUnlocked = sessions >= targetSessions && assessments >= targetAssessments && documents >= targetDocuments;

  return (
    <div className={cn("bg-white border border-divider rounded-xl overflow-hidden shadow-sm", className)}>
      <div className="px-5 py-4 flex flex-col md:flex-row items-center gap-6 md:gap-8">
        <div className="flex items-center shrink-0">
          <div>
            <div style={{ ...TYPE_SCALE.HeadingSmall, marginBottom: 2 }}>
              {isUnlocked ? "Evidence Workspace Unlocked" : "Unlock Evidence Workspace"}
            </div>
            <div style={{ ...TYPE_SCALE.LabelMicro }}>
              {isUnlocked ? "All clinical requirements met for verification." : "Complete requirements to begin evidence review."}
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-wrap gap-x-8 gap-y-4 w-full">
          <ProgressStep icon={Video} label="Sessions" current={sessions} target={targetSessions} />
          <ProgressStep icon={ClipboardList} label="Assessments" current={assessments} target={targetAssessments} />
          <ProgressStep icon={FileText} label="Documents" current={documents} target={targetDocuments} />
        </div>

        {!isUnlocked && (
           <div className="hidden lg:flex items-center gap-2 text-text-disabled shrink-0 pl-4 border-l border-divider">
              <Typography variant="label-micro" className="uppercase font-bold italic">Analysis & Reports Locked</Typography>
              <Lock size={12} />
           </div>
        )}
      </div>
    </div>
  );
}
