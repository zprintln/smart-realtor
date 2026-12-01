import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";
import { SmartRealtorAPI } from "@/lib/api-client";

interface PropertyQueryBoxProps {
  onQueryProcessed: (queryParams: any) => void; // callback to update search filters
  onUserInput?: (value: string) => void; // optional callback when user types
}

export function PropertyQueryBox({ onQueryProcessed, onUserInput }: PropertyQueryBoxProps) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!query) return;
    const input = query;
    setLoading(true);
    setQuery("");
    try {
      const data = await SmartRealtorAPI.propertyQuery(input);
      onQueryProcessed(data);
    } catch (err) {
      console.error("Error processing query:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex gap-2 items-center mb-4">
      <Input
        placeholder="Describe your ideal home..."
        value={query}
        onChange={(e) => {
          const value = e.target.value;
          setQuery(value);
          if (onUserInput && value.trim().length > 0) {
            onUserInput(value);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            handleSubmit();
          }
        }}
        className="flex-1 h-12"
      />
      <Button
        onClick={handleSubmit}
        size="lg"
        className="h-12 px-6"
        disabled={loading}
      >
        {loading ? "Processing..." : <Send className="h-4 w-4" />}
      </Button>
    </div>
  );
}
