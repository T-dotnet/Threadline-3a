import React, { useState } from "react";
import { Video, Link as LinkIcon, Hash, ArrowRight, Copy, Check } from "lucide-react";
import { Modal } from "../../../components/ui/Modal";
import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { Typography } from "../../../components/ui/Typography";
import { Badge } from "../../../components/ui/Badge";
import { Tabs } from "../../../components/ui/Tabs";
import { cn } from "../../../lib/utils";

interface CreateSessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSessionCreate: (sessionInfo: { type: 'new' | 'existing', code?: string }) => void;
}

export function CreateSessionModal({ isOpen, onClose, onSessionCreate }: CreateSessionModalProps) {
  const [activeTab, setActiveTab] = useState<string>("New Session");
  const [sessionCode, setSessionCode] = useState("");
  const [copied, setCopied] = useState(false);
  const meetingLink = "https://telehealth.threadline.com/room/clinical-session-xf92";

  const handleCopyLink = () => {
    navigator.clipboard.writeText(meetingLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs = ["New Session", "Add Existing"];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Session"
      width={500}
    >
      <div className="space-y-6">
        <Typography variant="body-sm" className="text-text-secondary leading-relaxed">
          Choose how you want to start this clinical session. You can create a new meeting room or add an existing one using a code.
        </Typography>

        <div className="w-full">
          <Tabs 
            tabs={tabs} 
            active={activeTab} 
            onSelect={setActiveTab} 
            className="mb-6 border-b border-divider"
          />

          {activeTab === "New Session" && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="p-4 bg-slate-50 border border-divider rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                   <Typography variant="label-micro" className="text-text-secondary uppercase font-bold tracking-wider">Meeting Room Link</Typography>
                   <Badge variant="soft" className="bg-emerald-100 text-emerald-800 border-none px-2.5 py-0.5 rounded-full text-[10px] font-bold">Ready</Badge>
                </div>
                <div className="flex gap-2">
                  <div className="flex-1 bg-white border border-divider rounded-lg px-3 py-2.5 text-xs font-mono truncate text-text-secondary shadow-sm">
                    {meetingLink}
                  </div>
                  <Button variant="outline" size="icon" onClick={handleCopyLink} className="shrink-0 h-10 w-10">
                    {copied ? <Check size={18} className="text-success" /> : <LinkIcon size={18} />}
                  </Button>
                </div>
                <Typography variant="body-sm" className="text-[11px] text-text-disabled leading-relaxed italic">
                  Share this link with your patient to invite them to the telehealth session. The session will automatically start gathering clinical evidence once connected.
                </Typography>
              </div>

              <Button 
                className="w-full h-12 text-md font-bold" 
                variant="brand"
                onClick={() => onSessionCreate({ type: 'new' })}
              >
                <Video size={18} className="mr-2" /> Start Session Now
              </Button>
            </div>
          )}

          {activeTab === "Add Existing" && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="space-y-3">
                <Typography variant="label-micro" className="text-text-secondary uppercase font-bold tracking-wider">Session Code</Typography>
                <Input 
                  placeholder="e.g. SES-9921-X" 
                  value={sessionCode}
                  onChange={(e) => setSessionCode(e.target.value)}
                  className="h-12 text-lg font-mono uppercase tracking-widest"
                />
                <Typography variant="body-sm" className="text-[11px] text-text-disabled leading-relaxed">
                  Enter the unique 8-digit code provided for the existing session record. This will allow you to continue documentation from a previous intake.
                </Typography>
              </div>

              <Button 
                className="w-full h-12 text-md font-bold" 
                variant="brand"
                disabled={!sessionCode.trim()}
                onClick={() => onSessionCreate({ type: 'existing', code: sessionCode })}
              >
                Add Session <ArrowRight size={18} className="ml-2" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
