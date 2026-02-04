"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { HelpCircle, Settings, Star, LogOut, ShieldCheck, Sun, Moon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function Header() {
    const { data: session } = useSession();
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <header className="h-12 border-b flex items-center justify-between px-4 bg-background z-10 sticky top-0">
            <div className="flex items-center gap-2 flex-1">
                <div className="flex items-center gap-2 text-blue-500 font-bold shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                    <span className="text-sm tracking-tight text-blue-500">Workspace Audit</span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    className="text-muted-foreground hover:text-foreground transition-colors p-1.5 rounded-md hover:bg-muted"
                    aria-label="Toggle theme"
                >
                    {mounted ? (
                        theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-500" />
                    ) : (
                        <div className="w-4 h-4" />
                    )}
                </button>

                {session ? (
                    <>
                        <button className="text-muted-foreground hover:text-foreground">
                            <HelpCircle className="w-4 h-4" />
                        </button>
                        <button className="text-muted-foreground hover:text-foreground">
                            <Settings className="w-4 h-4" />
                        </button>
                        <button className="text-muted-foreground hover:text-foreground">
                            <Star className="w-4 h-4" />
                        </button>
                        <div className="flex items-center gap-3 border-l pl-4 ml-2">
                            <div className="flex flex-col items-end mr-1">
                                <span className="text-[10px] font-medium leading-tight">{session.user?.name}</span>
                                <button
                                    onClick={() => signOut()}
                                    className="text-[9px] text-muted-foreground hover:text-red-400 flex items-center gap-1"
                                >
                                    <LogOut className="w-2.5 h-2.5" /> Sign out
                                </button>
                            </div>
                            <Avatar className="w-8 h-8 cursor-pointer border ring-1 ring-border">
                                <AvatarImage src={session.user?.image || ""} />
                                <AvatarFallback className="text-[10px]">{session.user?.name?.slice(0, 2).toUpperCase() || "UA"}</AvatarFallback>
                            </Avatar>
                        </div>
                    </>
                ) : (
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-7 text-[10px] border-primary/20 bg-primary/10 hover:bg-primary/20 text-blue-500 font-bold px-3"
                        onClick={() => signIn("google")}
                    >
                        Sign in with Google
                    </Button>
                )}
            </div>
        </header>
    );
}


