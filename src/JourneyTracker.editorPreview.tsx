import { ReactElement } from "react";
import { JourneyTrackerPreviewProps } from "../typings/JourneyTrackerProps";
import { JourneyTrack } from "./components/JourneyTrack";
import { Marker } from "./components/MarkerUtils";

// Attribute values are not available in Studio Pro, so the preview uses sample scores and spreads markers evenly
export function preview(props: JourneyTrackerPreviewProps): ReactElement {
    const maxValue = props.maxScore && props.maxScore > 0 ? props.maxScore : 5;
    const markers: Marker[] = props.markerList.map((marker, index) => ({
        name: marker.markerName,
        showName: marker.showMarkerName,
        icon: marker.markerIcon,
        value: ((index + 1) / (props.markerList.length + 1)) * maxValue,
        above: marker.markerAbove,
        showLine: marker.addMarkerLine || !marker.markerIcon,
        highLight: marker.highLight
    }));

    return (
        <JourneyTrack
            maxValue={maxValue}
            previousValue={props.previousScore ? maxValue * 0.4 : undefined}
            currentValue={maxValue * 0.6}
            currentOnTop={props.currentOnTop}
            startIcon={props.startIcon}
            endIcon={props.endIcon}
            iconsAlongSide={props.iconsAlongSide}
            markers={markers}
            className={props.className}
            style={props.styleObject}
        />
    );
}

export function getPreviewCss(): string {
    return require("./ui/JourneyTracker.scss");
}
