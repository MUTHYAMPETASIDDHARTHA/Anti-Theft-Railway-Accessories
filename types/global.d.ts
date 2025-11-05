// Temporary shims to allow the project to typecheck before dependencies are installed.
declare module "swr";
declare module "lucide-react";
declare module "recharts";
declare module "next-themes";
declare module "react" {
  export type ReactNode = any;
}

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}


