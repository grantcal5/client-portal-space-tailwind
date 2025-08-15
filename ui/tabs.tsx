
"use client";
import React from "react";

type TabsContext = { value: string, set: (v: string)=>void };
const Ctx = React.createContext<TabsContext | null>(null);

export function Tabs({ defaultValue, className = "", children }: React.PropsWithChildren<{ defaultValue: string; className?: string }>) {
  const [value, set] = React.useState(defaultValue);
  return <Ctx.Provider value={{ value, set }}><div className={className}>{children}</div></Ctx.Provider>;
}

export function TabsList({ children }: React.PropsWithChildren) {
  return <div className="tabs">{children}</div>;
}

export function TabsTrigger({ value, children }: React.PropsWithChildren<{ value: string }>) {
  const ctx = React.useContext(Ctx)!;
  const active = ctx.value === value;
  return (
    <button type="button" onClick={()=>ctx.set(value)} className={`tab ${active ? "tab-active" : ""}`}>
      {children}
    </button>
  );
}

export function TabsContent({ value, children }: React.PropsWithChildren<{ value: string }>) {
  const ctx = React.useContext(Ctx)!;
  if (ctx.value !== value) return null;
  return <div>{children}</div>;
}
