import type { PuzzleSolver } from "../../core";

export const solve: PuzzleSolver = {
    part1: {
        expectedResult: { example: 91, full: 371 },

        solve: (input: string): number => {
            const map = input.split("\n").map((l) => [...l]);

            const height = map.length;
            const width = map[0]!.length;

            const countSquares = (startX: number, startY: number): number => {
                let squares = 0;

                for (let x = startX + 1; x < width; x++) {
                    const distance = x - startX;
                    const bottomY = startY + distance;

                    if (bottomY >= height) break;

                    if (
                        map[startY]![x] === "#" &&
                        map[bottomY]![startX] === "#" &&
                        map[bottomY]![x] === "#"
                    )
                        squares++;
                }

                return squares;
            };

            let squares = 0;
            for (let y = 0; y < height; y++) {
                for (let x = 0; x < width; x++) {
                    if (map[y]![x] === "#") {
                        squares += countSquares(x, y);
                    }
                }
            }

            return squares;
        }
    },

    part2: {
        expectedResult: { example: 196, full: 1907 },

        solve: (input: string): number => {
            const map = input.split("\n").map((l) => [...l]);

            const height = map.length;
            const width = map[0]!.length;

            const countSquares = (startX: number, startY: number): number => {
                let squares = 0;

                for (let dx = 1; startX + dx < width; dx++) {
                    const maxDy = Math.min(startX, height - startY - dx - 1);

                    for (let dy = 0; dy <= maxDy; dy++) {
                        if (
                            map[startY + dy]![startX + dx] === "#" &&
                            map[startY + dy + dx]![startX + dx - dy] === "#" &&
                            map[startY + dx]![startX - dy] === "#"
                        )
                            squares++;
                    }
                }

                return squares;
            };

            let squares = 0;
            for (let y = 0; y < map.length; y++) {
                for (let x = 0; x < map[0]!.length; x++) {
                    if (map[y]![x] === "#") {
                        squares += countSquares(x, y);
                    }
                }
            }

            return squares;
        }
    }
};
