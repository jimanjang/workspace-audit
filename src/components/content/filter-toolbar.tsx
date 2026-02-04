import { Search, ChevronDown, ListFilter, Maximize2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function FilterToolbar() {
    return (
        <div className="mx-6 mt-6 flex items-center gap-2">
            <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search settings..."
                    className="pl-9 h-9 bg-card/50 border-muted-foreground/20 text-xs"
                />
            </div>

            <div className="flex gap-2">
                <Button variant="outline" size="sm" className="h-9 px-3 text-xs border-muted-foreground/20 bg-card/50">
                    Show All Targets <ChevronDown className="w-3.5 h-3.5 ml-2 text-muted-foreground" />
                </Button>
                <Button variant="outline" size="sm" className="h-9 px-3 text-xs border-muted-foreground/20 bg-card/50">
                    All Findings <ChevronDown className="w-3.5 h-3.5 ml-2 text-muted-foreground" />
                </Button>
                <Button variant="outline" size="sm" className="h-9 px-3 text-xs border-muted-foreground/20 bg-card/50">
                    All Standards <ChevronDown className="w-3.5 h-3.5 ml-2 text-muted-foreground" />
                </Button>
            </div>

            <div className="ml-auto">
                <Button variant="outline" size="sm" className="h-9 px-3 text-xs border-muted-foreground/20 bg-card/50 text-muted-foreground">
                    <Maximize2 className="w-3.5 h-3.5 mr-2" /> Expand All <ListFilter className="w-3.5 h-3.5 ml-2" />
                </Button>
            </div>
        </div>
    );
}
