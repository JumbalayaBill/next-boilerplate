import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Next.js Boilerplate</CardTitle>
          <CardDescription>
            Ready to build with Next.js 16, shadcn/ui, and Tailwind CSS v4
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-muted-foreground text-sm">
            This boilerplate includes:
          </p>
          <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
            <li>Next.js 16 with App Router</li>
            <li>React 19</li>
            <li>TypeScript (strict mode)</li>
            <li>Tailwind CSS v4</li>
            <li>shadcn/ui components</li>
            <li>Docker support</li>
          </ul>
          <div className="flex gap-2 mt-2">
            <Button>Get Started</Button>
            <Button variant="outline">Documentation</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
