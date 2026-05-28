
// card.js
import React from "react";
import { cn } from "./lib/utils";

const Card = React.forwardRef((props, ref) => {
  const { className, ...rest } = props;
  return (
    <div
      ref={ref}
      className={cn(
        "rounded-lg border border-gray-200 bg-white text-gray-950 shadow-sm dark:border-gray-800 dark:bg-gray-950 dark:text-gray-50",
        className
      )}
      {...rest}
    />
  );
});
Card.displayName = "Card";

const CardContent = React.forwardRef((props, ref) => {
  const { className, ...rest } = props;
  return (
    <div
      ref={ref}
      className={cn("p-6", className)}
      {...rest}
    />
  );
});
CardContent.displayName = "CardContent";

export { Card, CardContent };
