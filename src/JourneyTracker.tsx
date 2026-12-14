import { ReactElement } from "react";
import { EditableValue } from "mendix";
import { Big } from "big.js";
import { JourneyTrackerContainerProps } from "../typings/JourneyTrackerProps";
import { JourneyTrack } from "./components/JourneyTrack";
import { convertMarker, Marker } from "./components/MarkerUtils";
import "./ui/JourneyTracker.scss";

// Undefined while loading or when the attribute is empty
function toNumber(attribute?: EditableValue<Big>): number | undefined {
    return attribute?.value?.toNumber();
}

export function JourneyTracker(props: JourneyTrackerContainerProps): ReactElement {
    const markers = props.markerList.map(convertMarker).filter((marker): marker is Marker => marker !== undefined);

    return (
        <JourneyTrack
            maxValue={props.maxScore}
            previousValue={toNumber(props.previousScore)}
            currentValue={toNumber(props.currentScore)}
            currentOnTop={props.currentOnTop}
            startIcon={props.startIcon?.value}
            endIcon={props.endIcon?.value}
            iconsAlongSide={props.iconsAlongSide}
            markers={markers}
            className={props.class}
            style={props.style}
        />
    );
}
