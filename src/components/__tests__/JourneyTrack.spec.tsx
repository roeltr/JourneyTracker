import "@testing-library/jest-dom";
import { render } from "@testing-library/react";
import { JourneyTrack, JourneyTrackProps } from "../JourneyTrack";

const defaultProps: JourneyTrackProps = {
    maxValue: 10,
    currentOnTop: false,
    iconsAlongSide: true,
    markers: []
};

function renderTrack(props: Partial<JourneyTrackProps> = {}): HTMLElement {
    return render(<JourneyTrack {...defaultProps} {...props} />).container;
}

describe("JourneyTrack", () => {
    it("sizes the bars and exposes progress to assistive technology", () => {
        const container = renderTrack({ previousValue: 3, currentValue: 6 });

        expect(container.querySelector<HTMLElement>(".journey-tracker__progress--previous")!.style.width).toBe("30%");
        expect(container.querySelector<HTMLElement>(".journey-tracker__progress--current")!.style.width).toBe("60%");
        const bar = container.querySelector(".journey-tracker__bar")!;
        expect(bar.getAttribute("role")).toBe("progressbar");
        expect(bar.getAttribute("aria-valuenow")).toBe("6");
        expect(bar.getAttribute("aria-valuemax")).toBe("10");
    });

    it("renders an empty bar while values are loading", () => {
        const container = renderTrack();

        expect(container.querySelector<HTMLElement>(".journey-tracker__progress--current")!.style.width).toBe("0%");
    });

    it("shows the higher score as the darker bar", () => {
        const container = renderTrack({ previousValue: 8, currentValue: 6 });

        expect(container.querySelector(".journey-tracker__progress--previous")).toHaveClass(
            "journey-tracker__progress--dark"
        );
        expect(container.querySelector(".journey-tracker__progress--current")).not.toHaveClass(
            "journey-tracker__progress--dark"
        );
    });

    it("keeps the current score in front when currentOnTop is set", () => {
        const container = renderTrack({ previousValue: 8, currentValue: 6, currentOnTop: true });

        expect(container.querySelector(".journey-tracker__progress--current")).toHaveClass(
            "journey-tracker__progress--dark",
            "journey-tracker__progress--front"
        );
    });

    it("positions markers and highlights reached ones", () => {
        const container = renderTrack({
            currentValue: 5,
            markers: [
                {
                    name: "Half",
                    showName: true,
                    icon: undefined,
                    value: 5,
                    above: false,
                    showLine: true,
                    highLight: "whenReached"
                },
                {
                    name: "End",
                    showName: false,
                    icon: undefined,
                    value: 8,
                    above: true,
                    showLine: true,
                    highLight: "whenReached"
                }
            ]
        });

        const markers = container.querySelectorAll<HTMLElement>(".journey-tracker__marker");
        expect(markers).toHaveLength(2);
        expect(markers[0].style.left).toBe("50%");
        expect(markers[0]).toHaveClass("journey-tracker__marker--reached");
        expect(markers[0]).toHaveTextContent("Half");
        expect(markers[1]).toHaveClass("journey-tracker__marker--above");
        expect(markers[1]).not.toHaveClass("journey-tracker__marker--reached");
        expect(markers[1]).not.toHaveTextContent("End");
    });

    it("applies the Mendix class and style", () => {
        const container = renderTrack({ className: "my-class", style: { margin: 4 } });

        const root = container.querySelector<HTMLElement>(".journey-tracker")!;
        expect(root).toHaveClass("my-class");
        expect(root.style.margin).toBe("4px");
    });
});
