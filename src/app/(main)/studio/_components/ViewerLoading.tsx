import { LoaderCircle } from "lucide-react";

export default function ViewerLoading() {
  return (
    <div className="flex h-full w-full items-center justify-center text-ink-2">
      <LoaderCircle className="size-6 animate-spin" aria-label="Loading" />
    </div>
  );
}
