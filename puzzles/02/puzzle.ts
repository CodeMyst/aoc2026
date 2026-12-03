import type { PuzzleSolver } from "../../core";

export const solve: PuzzleSolver = {
    part1: {
        expectedResult: { example: 16, full: 3_958 },

        solve: (input: string): number => {
            return [...input].reduce<number>((currentPos: number, waypoint) => {
                const target = "roygbv".indexOf(waypoint);
                return currentPos + ((target - (currentPos % 6) + 6) % 6 || 6);
            }, 0);
        }
    },

    part2: {
        expectedResult: { example: 32, full: 6511 },

        solve: (input: string): number => {
            const waypoints = [...input].map((w) => "roygbv".indexOf(w));

            let currentPos = 0;
            while (waypoints.length > 0) {
                let bestIndex = 0;
                let bestPos = 0;

                for (let i = 0; i < waypoints.length; i++) {
                    const pos = currentPos + ((waypoints[i]! - (currentPos % 6) + 6) % 6 || 6);

                    if (pos > bestPos) {
                        bestIndex = i;
                        bestPos = pos;
                    }
                }

                waypoints.splice(bestIndex, 1);
                currentPos = bestPos;
            }

            return currentPos;
        }
    }
};
