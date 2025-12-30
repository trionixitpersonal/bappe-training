import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export function ButtonBack() {
  return (
    <Button variant="ghost" size="sm">
      <ArrowLeft className="mr-2 h-4 w-4" />
      Back
    </Button>
  );
}
