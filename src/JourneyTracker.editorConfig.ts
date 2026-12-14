import { JourneyTrackerPreviewProps } from "../typings/JourneyTrackerProps";

export type Platform = "web" | "desktop";

export type Properties = PropertyGroup[];

type PropertyGroup = {
    caption: string;
    propertyGroups?: PropertyGroup[];
    properties?: Property[];
};

type Property = {
    key: string;
    caption: string;
    description?: string;
    objectHeaders?: string[];
    objects?: ObjectProperties[];
    properties?: Properties[];
};

type ObjectProperties = {
    properties: PropertyGroup[];
    captions?: string[];
};

export type Problem = {
    property?: string;
    severity?: "error" | "warning" | "deprecation";
    message: string;
    studioMessage?: string;
    url?: string;
    studioUrl?: string;
};

function hideProperty(groups: PropertyGroup[], key: string): void {
    for (const group of groups) {
        group.properties = group.properties?.filter(property => property.key !== key);
        hideProperty(group.propertyGroups ?? [], key);
    }
}

export function getProperties(values: JourneyTrackerPreviewProps, defaultProperties: Properties): Properties {
    if (!values.startIcon && !values.endIcon) {
        hideProperty(defaultProperties, "iconsAlongSide");
    }
    if (!values.previousScore) {
        hideProperty(defaultProperties, "currentOnTop");
    }

    // Marker properties are nested per marker object
    const markerObjects =
        defaultProperties.flatMap(group => group.properties ?? []).find(property => property.key === "markerList")
            ?.objects ?? [];
    values.markerList.forEach((marker, index) => {
        const markerProperties = markerObjects[index]?.properties;
        if (!markerProperties) {
            return;
        }
        if (!marker.markerName) {
            hideProperty(markerProperties, "showMarkerName");
        }
        if (!marker.markerIcon) {
            hideProperty(markerProperties, "addMarkerLine");
        }
    });

    return defaultProperties;
}

export function check(values: JourneyTrackerPreviewProps): Problem[] {
    const errors: Problem[] = [];
    if (values.maxScore === null || values.maxScore <= 0) {
        errors.push({
            property: "maxScore",
            message: "Maximum score must be greater than zero."
        });
    }
    return errors;
}
