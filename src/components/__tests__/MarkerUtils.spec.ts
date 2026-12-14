import { Big } from "big.js";
import { EditableValue } from "mendix";
import { MarkerListType } from "../../../typings/JourneyTrackerProps";
import { convertMarker, isReached, Marker, toPercentage } from "../MarkerUtils";

function markerProps(value: number | undefined, overrides: Partial<MarkerListType> = {}): MarkerListType {
    return {
        showWhenZero: false,
        showMarkerName: false,
        highLight: "never",
        addMarkerLine: false,
        markerAbove: false,
        markerValue: { value: value === undefined ? undefined : new Big(value) } as EditableValue<Big>,
        ...overrides
    };
}

describe("toPercentage", () => {
    it("calculates the position relative to the maximum", () => {
        expect(toPercentage(2, 8)).toBe(25);
    });

    it("clamps values outside the bar", () => {
        expect(toPercentage(12, 8)).toBe(100);
        expect(toPercentage(-1, 8)).toBe(0);
    });

    it("returns 0 for missing values or an invalid maximum", () => {
        expect(toPercentage(undefined, 8)).toBe(0);
        expect(toPercentage(NaN, 8)).toBe(0);
        expect(toPercentage(2, 0)).toBe(0);
        expect(toPercentage(2, -5)).toBe(0);
    });
});

describe("convertMarker", () => {
    it("converts a marker", () => {
        expect(convertMarker(markerProps(3))).toMatchObject({ value: 3, showLine: true });
    });

    it("hides markers without a value", () => {
        expect(convertMarker(markerProps(undefined))).toBeUndefined();
    });

    it("hides markers at zero unless showWhenZero is set", () => {
        expect(convertMarker(markerProps(0))).toBeUndefined();
        expect(convertMarker(markerProps(0, { showWhenZero: true }))).toMatchObject({ value: 0 });
    });
});

describe("isReached", () => {
    const marker = (highLight: Marker["highLight"]): Marker => ({
        name: "",
        showName: false,
        icon: undefined,
        value: 3,
        above: false,
        showLine: false,
        highLight
    });

    it("follows the highlight setting", () => {
        expect(isReached(marker("never"), 5)).toBe(false);
        expect(isReached(marker("always"), undefined)).toBe(true);
        expect(isReached(marker("whenReached"), 2)).toBe(false);
        expect(isReached(marker("whenReached"), 3)).toBe(true);
        expect(isReached(marker("whenReached"), undefined)).toBe(false);
    });
});
