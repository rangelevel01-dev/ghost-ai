import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Home() {
  return (
    <div className="min-h-screen bg-base text-copy-primary">
      <main className="mx-auto flex max-w-3xl flex-col gap-8 p-8">
        <header>
          <h1 className="text-2xl font-semibold text-copy-primary">Ghost AI</h1>
          <p className="text-sm text-copy-muted">
            Design system smoke test — verifies every primitive component imports
            and renders against the dark theme tokens from ui-context.md.
          </p>
        </header>

        {/* Button */}
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-copy-secondary">Button</h2>
          <div className="flex gap-2">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
          </div>
        </section>

        {/* Card */}
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-copy-secondary">Card</h2>
          <Card className="bg-surface border-surface-border">
            <CardHeader>
              <CardTitle>Project: Untitled design</CardTitle>
              <CardDescription>
                A workspace for collaborative system design.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-copy-muted">
                Cards sit on the surface token with the elevated border.
              </p>
            </CardContent>
            <CardFooter>
              <Button size="sm">Open</Button>
            </CardFooter>
          </Card>
        </section>

        {/* Input + Textarea */}
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-copy-secondary">
            Input / Textarea
          </h2>
          <Input placeholder="Project name" />
          <Textarea placeholder="Describe the system you want to design…" />
        </section>

        {/* Tabs */}
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-copy-secondary">Tabs</h2>
          <Tabs defaultValue="canvas">
            <TabsList>
              <TabsTrigger value="canvas">Canvas</TabsTrigger>
              <TabsTrigger value="spec">Spec</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="canvas">Canvas content</TabsContent>
            <TabsContent value="spec">Spec content</TabsContent>
            <TabsContent value="settings">Settings content</TabsContent>
          </Tabs>
        </section>

        {/* Dialog */}
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-copy-secondary">Dialog</h2>
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>
              Open dialog
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Import starter design</DialogTitle>
                <DialogDescription>
                  Choose a template to load into the canvas.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button>Confirm</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </section>

        {/* ScrollArea */}
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-copy-secondary">
            ScrollArea
          </h2>
          <ScrollArea className="h-32 w-full rounded-2xl border border-surface-border bg-surface p-4">
            <div className="text-sm text-copy-muted">
              {Array.from({ length: 20 }).map((_, i) => (
                <p key={i}>Scrollable row {i + 1}</p>
              ))}
            </div>
          </ScrollArea>
        </section>

        {/* Token preview strip */}
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-copy-secondary">
            Tokens (from ui-context.md)
          </h2>
          <div className="grid grid-cols-4 gap-2">
            <div className="rounded-xl bg-base p-3 text-xs text-copy-primary">
              bg-base
            </div>
            <div className="rounded-xl bg-surface p-3 text-xs text-copy-primary">
              bg-surface
            </div>
            <div className="rounded-xl bg-elevated p-3 text-xs text-copy-primary">
              bg-elevated
            </div>
            <div className="rounded-xl bg-subtle p-3 text-xs text-copy-primary">
              bg-subtle
            </div>
            <div className="rounded-xl bg-base-dim p-3 text-xs text-brand">
              text-brand
            </div>
            <div className="rounded-xl bg-base-dim p-3 text-xs text-ai-text">
              text-ai-text
            </div>
            <div className="rounded-xl bg-base-dim p-3 text-xs text-success">
              text-success
            </div>
            <div className="rounded-xl bg-base-dim p-3 text-xs text-error">
              text-error
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
