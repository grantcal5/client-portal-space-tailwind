
import React from "react";
export function Progress({ value = 0 }: { value?: number }) {
  const v = Math.max(0, Math.min(100, value));
  return <div className="progress"><div className="progress-bar" style={{ width: `${v}%` }} /></div>;
}
export default Progress;
