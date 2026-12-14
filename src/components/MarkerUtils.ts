import { WebIcon } from "mendix";
import { HighLightEnum, MarkerListType } from "../../typings/JourneyTrackerProps";

export interface Marker {
    name: string;
    showName: boolean;
    icon: WebIcon;
    value: number;
    above: boolean;
    showLine: boolean;
    highLight: HighLightEnum;
}

// Position of a value on the bar as a percentage, clamped to the bar
export function toPercentage(value: number | undefined, maxValue: number): number {
    if (value === undefined || !Number.isFinite(value) || !(maxValue > 0)) {
        return 0;
    }
    return Math.min(Math.max((value / maxValue) * 100, 0), 100);
}

export function isReached(marker: Marker, currentValue: number | undefined): boolean {
    if (marker.highLight === "always") {
        return true;
    }
    return marker.highLight === "whenReached" && currentValue !== undefined && currentValue >= marker.value;
}

// Returns undefined for markers that should not be shown: no position available, or zero without showWhenZero
export function convertMarker(marker: MarkerListType): Marker | undefined {
    const value = marker.markerValue.value?.toNumber();
    if (value === undefined || (value === 0 && !marker.showWhenZero)) {
        return undefined;
    }
    return {
        name: marker.markerName?.value ?? "",
        showName: marker.showMarkerName,
        icon: marker.markerIcon?.value,
        value,
        above: marker.markerAbove,
        showLine: marker.addMarkerLine || !marker.markerIcon?.value,
        highLight: marker.highLight
    };
}
