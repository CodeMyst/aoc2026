import type { PuzzleSolver } from "../../core";

export const solve: PuzzleSolver = {
    part1: {
        expectedResult: { example: 186_276, full: 26_547_168 },

        solve: (input: string): number => {
            const occurances = input
                .split("\n")
                .map(Number)
                .reduce<Record<number, number>>((acc, num) => {
                    acc[num] = (acc[num] || 0) + 1;
                    return acc;
                }, {});

            return Object.entries(occurances)
                .map(([n, o]) => [Number(n), o] as [number, number])
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3)
                .map((o) => o[0])
                .reduce((acc, num) => acc * num);
        }
    },

    part2: {
        expectedResult: { example: 193_050, full: 44_242_704 },

        solve: (input: string): number => {
            const occurances = input
                .split("\n")
                .map(Number)
                .reduce<Record<number, number>>((acc, num) => {
                    acc[num] = (acc[num] || 0) + 1;
                    return acc;
                }, {});

            return Object.entries(occurances)
                .map(([n, o]) => [Number(n), o] as [number, number])
                .sort((a, b) => a[1] - b[1])
                .slice(0, 3)
                .map((o) => o[0])
                .reduce((acc, num) => acc * num);
        }
    }
};
