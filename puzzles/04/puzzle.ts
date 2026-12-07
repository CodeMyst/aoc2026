import type { PuzzleSolver } from "../../core";

export const solve: PuzzleSolver = {
    part1: {
        expectedResult: { example: 31, full: 8_048 },

        solve: (input: string): number => {
            return input
                .split("\n")
                .reduce((acc, barcode) => acc + minValidInstructions(barcode), 0);
        }
    },

    part2: {
        expectedResult: { example: 16, full: 1_846 },

        solve: (input: string): number => {
            return minValidInstructions(input.split("\n").join(""));
        }
    }
};

function fitsLength(barcode: string, instructionLength: number): boolean {
    const column: (string | undefined)[] = new Array(instructionLength);

    for (let i = 0; i < barcode.length; i++) {
        const color = barcode[i]!;
        if (color === "?") continue;

        const seen = column[i % instructionLength];
        if (seen === undefined) column[i % instructionLength] = color;
        else if (seen !== color) return false;
    }

    return true;
}

function minValidInstructions(barcode: string): number {
    let instructionLength = 1;
    while (!fitsLength(barcode, instructionLength)) instructionLength++;
    return instructionLength;
}
