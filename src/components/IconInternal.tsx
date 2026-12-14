import { ReactElement } from "react";
import { WebIcon } from "mendix";
import classNames from "classnames";

export interface IconInternalProps {
    icon: WebIcon;
    className?: string;
}

// Renders a Mendix WebIcon (glyph, image or icon font)
export function IconInternal({ icon, className }: IconInternalProps): ReactElement | null {
    if (icon?.type === "glyph") {
        return <span className={classNames("glyphicon", icon.iconClass, className)} aria-hidden />;
    }
    if (icon?.type === "image") {
        return <img src={icon.iconUrl} className={className} aria-hidden alt="" />;
    }
    if (icon?.type === "icon") {
        return <span className={classNames(icon.iconClass, className)} aria-hidden />;
    }
    return null;
}
