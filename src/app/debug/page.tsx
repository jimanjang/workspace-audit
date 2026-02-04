"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { debugSearchPolicies } from "@/app/actions/debug";

export default function DebugPage() {
    const [keyword, setKeyword] = useState("");
    const [results, setResults] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        setLoading(true);
        try {
            const types = await debugSearchPolicies(keyword);
            setResults(types);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 space-y-4 text-foreground bg-background min-h-screen">
            <h1 className="text-2xl font-bold">Policy Type Debugger</h1>
            <div className="flex gap-2">
                <Input
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="Enter keyword (e.g., password, security)"
                />
                <Button onClick={handleSearch} disabled={loading}>
                    {loading ? "Searching..." : "Search"}
                </Button>
            </div>
            <div className="border p-4 rounded bg-card mt-4">
                <h2 className="font-semibold mb-2">Found Setting Types:</h2>
                <ul className="list-disc pl-5 space-y-1">
                    {results.map((r, i) => (
                        <li key={i} className="text-sm font-mono">{r}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
