import type { SVGProps } from "react";

export type IconName =
  | "search" | "arrow-right" | "arrow-left" | "doc" | "compass"
  | "list" | "tag" | "help" | "globe" | "chevron" | "gear"
  | "share" | "refresh" | "play" | "clock" | "menu";

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  size?: number;
}

/**
 * Single stroke-based icon set. All icons share the same viewBox, stroke
 * weight, and round caps for visual consistency. Add new icons by appending
 * a case below — paths only, no fills.
 */
export function Icon({ name, size = 14, ...rest }: IconProps) {
  const props: SVGProps<SVGSVGElement> = {
    width: size, height: size, viewBox: "0 0 24 24",
    fill: "none", stroke: "currentColor", strokeWidth: 1.7,
    strokeLinecap: "round", strokeLinejoin: "round",
    ...rest,
  };
  switch (name) {
    case "search":      return (<svg {...props}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>);
    case "arrow-right": return (<svg {...props}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
    case "arrow-left":  return (<svg {...props}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>);
    case "doc":         return (<svg {...props}><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6" /></svg>);
    case "compass":     return (<svg {...props}><circle cx="12" cy="12" r="9" /><path d="M14.5 9.5L13 13l-3.5 1.5L11 11z" /></svg>);
    case "list":        return (<svg {...props}><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></svg>);
    case "tag":         return (<svg {...props}><path d="M20.6 13.4L13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" /><circle cx="7" cy="7" r="1.5" /></svg>);
    case "help":        return (<svg {...props}><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 3.5" /><circle cx="12" cy="17" r=".5" fill="currentColor" /></svg>);
    case "globe":       return (<svg {...props}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18" /></svg>);
    case "chevron":     return (<svg {...props}><path d="M6 9l6 6 6-6" /></svg>);
    case "gear":        return (<svg {...props}><circle cx="12" cy="12" r="3" /><path d="M12 1v6M12 17v6M4.2 4.2l4.2 4.2M15.6 15.6l4.2 4.2M1 12h6M17 12h6M4.2 19.8l4.2-4.2M15.6 8.4l4.2-4.2" /></svg>);
    case "share":       return (<svg {...props}><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v14" /></svg>);
    case "refresh":     return (<svg {...props}><path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5" /></svg>);
    case "play":        return (<svg {...props} fill="currentColor" stroke="none"><path d="M6 4l14 8-14 8z" /></svg>);
    case "clock":       return (<svg {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>);
    case "menu":        return (<svg {...props}><path d="M4 6h16M4 12h16M4 18h16" /></svg>);
  }
}
