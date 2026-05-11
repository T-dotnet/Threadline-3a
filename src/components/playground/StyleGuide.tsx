/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  Plus, 
  Search, 
  Check, 
  AlertTriangle, 
  Info, 
  X,
  FileText,
  Activity,
  User,
  MoreVertical
} from "lucide-react";

// UI Components
import { 
  Button, 
  Badge, 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  Typography, 
  Input, 
  Select, 
  Modal,
  Tabs,
  Separator,
  Avatar,
  Progress,
  Skeleton,
  Switch,
  Checkbox,
  DataPoint,
  Label,
  Textarea
} from "../ui";

// Shared Components
import { StatusBadge } from "../shared/StatusBadge";
import { ConfidenceBadge } from "../shared/ConfidenceBadge";
import { EmptyState } from "../shared/EmptyState";

export function StyleGuide() {
  const [showModal, setShowModal] = useState(false);
  const [inputValue, setInputValue] = useState("");

  return (
    <div className="py-12 space-y-16">
      <header className="space-y-6">
        <div className="space-y-2">
          <Typography variant="h1">Design System</Typography>
          <Typography variant="sub" className="text-xl">A complete overview of the Threadline component library and branding.</Typography>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <Card className="p-6 bg-slate-50 border-none shadow-none">
            <Typography variant="h3" className="mb-4">Key Updates to Design System</Typography>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <div className="h-5 w-5 rounded-full bg-[#06302c] text-white flex items-center justify-center text-[10px] shrink-0">1</div>
                <div>
                  <Typography variant="body" className="font-semibold">Typography Refresh</Typography>
                  <Typography variant="body-sm">H1 (5xl Serif), H2 (4xl Serif), and H3 (2xl Sans) decoupled for better hierarchy.</Typography>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="h-5 w-5 rounded-full bg-[#06302c] text-white flex items-center justify-center text-[10px] shrink-0">2</div>
                <div>
                  <Typography variant="body" className="font-semibold">Button Enhancements</Typography>
                  <Typography variant="body-sm">Deeply integrated <code className="text-xs bg-slate-200 px-1 rounded">icon</code> and <code className="text-xs bg-slate-200 px-1 rounded">iconRight</code> support.</Typography>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="h-5 w-5 rounded-full bg-[#06302c] text-white flex items-center justify-center text-[10px] shrink-0">3</div>
                <div>
                  <Typography variant="body" className="font-semibold">New Warning Badge</Typography>
                  <Typography variant="body-sm">Amber theme for deferred states and soft alerts.</Typography>
                </div>
              </li>
            </ul>
          </Card>

          <Card className="p-6 bg-slate-50 border-none shadow-none">
            <Typography variant="h3" className="mb-4">Newly Added Core Components</Typography>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {[
                "Tabs", "DataPoint", "Avatar", "Separator", 
                "Progress", "Skeleton", "Switch", "Checkbox", 
                "Label", "Textarea"
              ].map(comp => (
                <div key={comp} className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                  {comp}
                </div>
              ))}
            </div>
            <Typography variant="body-sm" className="mt-6 text-slate-500 italic">All components available under the standard UI export.</Typography>
          </Card>
        </div>
      </header>

      {/* Showcase New Components */}
      <section className="group">
        <div className="flex items-baseline gap-4 border-b border-divider pb-4 mb-8">
          <Typography variant="h2">Core Components</Typography>
          <Typography variant="body-sm" className="text-slate-400">Newly added primitives</Typography>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Tabs */}
          <Card className="p-6 space-y-4">
            <Typography variant="label-micro text-slate-400">Tabs Navigation</Typography>
            <Tabs 
              tabs={['Overview', 'Analysis', 'History']} 
              active="Analysis" 
              onSelect={() => {}} 
            />
          </Card>

          {/* Avatar & Progress */}
          <Card className="p-6 space-y-6">
            <div className="flex items-center gap-4">
              <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=128&h=128&fit=crop" />
              <div className="flex flex-col">
                <Typography variant="body" className="font-bold">Marcus Thorne</Typography>
                <Typography variant="body-sm">Client ID: thr-9281</Typography>
              </div>
            </div>
            <Separator />
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span>Profile Completion</span>
                <span>85%</span>
              </div>
              <Progress value={85} />
            </div>
          </Card>

          {/* Form Controls */}
          <Card className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <Label htmlFor="notifications">Email Notifications</Label>
              <Switch checked />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="terms" checked />
              <Label htmlFor="terms" className="text-xs">Accept clinical guidelines</Label>
            </div>
            <Separator />
            <div className="flex gap-8">
              <DataPoint label="Risk Level" value={<Badge variant="error">High</Badge>} />
              <DataPoint label="Last Visit" value="Apr 21, 2024" />
            </div>
          </Card>

          {/* Skeletons */}
          <Card className="p-6 space-y-4">
            <Typography variant="label-micro text-slate-400">Loading States (Skeleton)</Typography>
            <div className="flex items-center gap-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-4 w-[70%]" />
                <Skeleton className="h-3 w-[40%]" />
              </div>
            </div>
          </Card>

          {/* Textarea */}
          <Card className="p-6 space-y-3 lg:col-span-2">
            <Label>Clinical Observations</Label>
            <Textarea placeholder="Enter your notes here..." />
          </Card>
        </div>
      </section>

      {/* Typography */}
      <section className="space-y-8">
        <div className="border-b border-divider pb-2">
          <Typography variant="h2">Typography System</Typography>
        </div>
        <Card className="p-8 space-y-10">
          <div className="space-y-2">
            <Typography variant="h1">Headline 1 - Main Page Title</Typography>
            <Typography variant="body-sm" className="text-text-disabled uppercase tracking-widest font-bold">Variant: h1 • 5xl Serif • Page Hero Titles</Typography>
          </div>
          <div className="space-y-2">
            <Typography variant="h2">Headline 2 - Major Section Title</Typography>
            <Typography variant="body-sm" className="text-text-disabled uppercase tracking-widest font-bold">Variant: h2 • 4xl Serif • Feature Headers</Typography>
          </div>
          <div className="space-y-2">
            <Typography variant="h3">Headline 3 - Internal Workspace Title</Typography>
            <Typography variant="body-sm" className="text-text-disabled uppercase tracking-widest font-bold">Variant: h3 • 2xl Sans • Component Headings</Typography>
          </div>
          <div className="space-y-2">
            <Typography variant="body">Body text for regular reading and descriptions. This uses Inter at 14px with normal tracking.</Typography>
            <Typography variant="body-sm" className="text-text-disabled uppercase tracking-widest font-bold">Variant: body • Sans Regular</Typography>
          </div>
        </Card>
      </section>

      {/* Buttons */}
      <section className="space-y-8">
        <div className="border-b border-divider pb-2">
          <Typography variant="h2">Buttons</Typography>
        </div>
        <Card className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <Typography variant="label-micro">Variants</Typography>
              <div className="flex flex-col gap-3">
                <Button variant="brand">Brand Primary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost Button</Button>
                <Button variant="info">Info Button</Button>
                <Button variant="error">Destructive</Button>
              </div>
            </div>
            <div className="space-y-4">
              <Typography variant="label-micro">Sizes</Typography>
              <div className="flex flex-col gap-3 items-start">
                <Button size="lg">Large Button</Button>
                <Button size="default">Default Button</Button>
                <Button size="sm">Small Button</Button>
                <Button size="xs">Tiny Button</Button>
              </div>
            </div>
            <div className="space-y-4">
              <Typography variant="label-micro">With Icons (Native Props)</Typography>
              <div className="flex flex-col gap-3">
                <Button variant="brand" icon={<Plus size={16} />}>Add Entry</Button>
                <Button variant="outline" iconRight={<Search size={16} />}>Search Right</Button>
                <Button variant="ghost" size="icon" icon={<MoreVertical size={18} />} />
              </div>
            </div>
            <div className="space-y-4">
              <Typography variant="label-micro">States</Typography>
              <div className="flex flex-col gap-3">
                <Button disabled>Disabled Button</Button>
                <Button variant="brand" className="animate-pulse">Loading State</Button>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Badges & Status */}
      <section className="space-y-8">
        <div className="border-b border-divider pb-2">
          <Typography variant="h2">Badges & Status</Typography>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="p-8 space-y-6">
            <Typography variant="h3">Base Badges</Typography>
            <div className="flex flex-wrap gap-3">
              <Badge variant="default">Default</Badge>
              <Badge variant="brand">Brand</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="info">Info</Badge>
              <Badge variant="error">Error</Badge>
              <Badge variant="warning">Warning (New)</Badge>
              <Badge variant="soft">Soft Mono</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </Card>

          <Card className="p-8 space-y-6">
            <Typography variant="h3">Domain Status Badges</Typography>
            <div className="flex flex-wrap gap-3">
              <StatusBadge status="approved" />
              <StatusBadge status="in-progress" />
              <StatusBadge status="completed" />
              <StatusBadge status="conflicts-unresolved" />
              <StatusBadge status="missing" />
              <StatusBadge status="new" />
            </div>
          </Card>

          <Card className="p-8 space-y-6">
            <Typography variant="h3">Confidence Indicators</Typography>
            <div className="flex flex-wrap gap-4">
              <ConfidenceBadge confidence="high" />
              <ConfidenceBadge confidence="medium" />
              <ConfidenceBadge confidence="low" />
            </div>
          </Card>
        </div>
      </section>

      {/* Form Elements */}
      <section className="space-y-8">
        <div className="border-b border-divider pb-2">
          <Typography variant="h2">Form Elements</Typography>
        </div>
        <Card className="p-8">
          <div className="max-w-xl space-y-8">
            <div className="space-y-2">
              <Typography variant="label-micro">Standard Input</Typography>
              <Input 
                placeholder="Enter client name..." 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Select label="Role Selection">
                <option>Clinician</option>
                <option>Admin</option>
                <option>Reviewer</option>
              </Select>
              <Select label="Date Range">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>Custom Range</option>
              </Select>
            </div>
          </div>
        </Card>
      </section>

      {/* Cards & Content */}
      <section className="space-y-8">
        <div className="border-b border-divider pb-2">
          <Typography variant="h2">Cards & Layout</Typography>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Analysis Overview</CardTitle>
              <CardDescription>Review the latest clinical signals detected in the transcript.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-24 flex items-center justify-center bg-gray-50 rounded-lg border border-dashed border-divider">
                <Typography variant="body-sm" className="text-text-disabled">Chart Placeholder</Typography>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-brand">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle>Session #1244</CardTitle>
                <Badge variant="brand">Processing</Badge>
              </div>
              <CardDescription>Oct 14, 2024 • 45 minutes</CardDescription>
            </CardHeader>
            <CardContent>
              <Typography variant="body-sm">Transcript analysis is 85% complete. 12 signals detected for review.</Typography>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Empty States & Feedback */}
      <section className="space-y-8">
        <div className="border-b border-divider pb-2">
          <Typography variant="h2">Feedback & Interstitials</Typography>
        </div>
        <div className="space-y-8">
          <EmptyState 
            icon={FileText}
            title="No Documents Uploaded"
            description="Start by dragging and dropping medical records or clinical assessments for this client."
            actionLabel="Upload First Document"
            onAction={() => {}}
          />
          
          <div className="flex justify-center">
            <Button variant="outline" onClick={() => setShowModal(true)}>
              Preview Modal Flow
            </Button>
          </div>
        </div>
      </section>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Diagnostic Review"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowModal(false)}>Discard</Button>
            <Button variant="brand" onClick={() => setShowModal(false)}>Submit Review</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Typography variant="body">
            You are about to submit the diagnostic review for <b>Major Depressive Disorder</b>. 
            This will lock the clinical signals for this session.
          </Typography>
          <div className="p-4 bg-primary-light/30 rounded-lg border border-primary/10 flex gap-3">
            <Info className="text-primary shrink-0" size={18} />
            <Typography variant="body-sm" className="text-primary italic">
              Confidence level is high based on 14 cross-verified signals.
            </Typography>
          </div>
        </div>
      </Modal>
    </div>
  );
}
