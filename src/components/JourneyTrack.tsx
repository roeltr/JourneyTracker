import { CSSProperties, ReactElement } from "react";
import { WebIcon } from "mendix";
import classNames from "classnames";
import { IconInternal } from "./IconInternal";
import { isReached, Marker, toPercentage } from "./MarkerUtils";

export interface JourneyTrackProps {
    maxValue: number;
    previousValue?: number;
    currentValue?: number;
    currentOnTop: boolean;
    startIcon?: WebIcon;
    endIcon?: WebIcon;
    iconsAlongSide: boolean;
    markers: Marker[];
    className?: string;
    style?: CSSProperties;
}

export function JourneyTrack({
    maxValue,
    previousValue,
    currentValue,
    currentOnTop,
    startIcon,
    endIcon,
    iconsAlongSide,
    markers,
    className,
    style
}: JourneyTrackProps): ReactElement {
    // The darker bar is the higher score, unless the current score should always be in front
    const currentInFront = currentOnTop || (currentValue ?? 0) > (previousValue ?? 0);
    const hasIcons = Boolean(startIcon || endIcon);

    return (
        <div
            className={classNames("journey-tracker", className, {
                "journey-tracker--icons-alongside": hasIcons && iconsAlongSide,
                "journey-tracker--icons-on-top": hasIcons && !iconsAlongSide
            })}
            style={style}
        >
            <IconInternal icon={startIcon} className="journey-tracker__icon journey-tracker__icon--start" />

            <div className="journey-tracker__content">
                <div
                    className="journey-tracker__bar"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={maxValue}
                    aria-valuenow={currentValue}
                >
                    <div
                        className={classNames("journey-tracker__progress", "journey-tracker__progress--previous", {
                            "journey-tracker__progress--dark": !currentInFront
                        })}
                        style={{ width: `${toPercentage(previousValue, maxValue)}%` }}
                    />
                    <div
                        className={classNames("journey-tracker__progress", "journey-tracker__progress--current", {
                            "journey-tracker__progress--dark": currentInFront,
                            "journey-tracker__progress--front": currentOnTop
                        })}
                        style={{ width: `${toPercentage(currentValue, maxValue)}%` }}
                    />
                </div>

                {markers.map((marker, index) => (
                    <div
                        key={index}
                        className={classNames("journey-tracker__marker", {
                            "journey-tracker__marker--above": marker.above,
                            "journey-tracker__marker--line": marker.showLine,
                            "journey-tracker__marker--reached": isReached(marker, currentValue)
                        })}
                        style={{ left: `${toPercentage(marker.value, maxValue)}%` }}
                    >
                        <IconInternal icon={marker.icon} className="journey-tracker__marker-icon" />
                        {marker.showName && <span className="journey-tracker__marker-name">{marker.name}</span>}
                    </div>
                ))}
            </div>

            <IconInternal icon={endIcon} className="journey-tracker__icon journey-tracker__icon--end" />
        </div>
    );
}
