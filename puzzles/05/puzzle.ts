import type { PuzzleSolver } from "../../core";

export const solve: PuzzleSolver = {
    part1: {
        expectedResult: { example: 4_268, full: 17_925 },

        solve: (input: string): number => {
            const evaluateInstruction = (currentValue: number, instruction: string): number => {
                const stripped = instruction.slice(1, -1);

                if (stripped.startsWith("*")) {
                    return currentValue * Number.parseInt(stripped.slice(1));
                } else if (stripped.startsWith("/")) {
                    return Math.floor(currentValue / Number.parseInt(stripped.slice(1)));
                } else if (stripped.includes("->")) {
                    const a = Number.parseInt(stripped[0]!);
                    const b = Number.parseInt(stripped[stripped.length - 1]!);
                    return Number.parseInt(
                        currentValue.toString().replaceAll(a.toString(), b.toString())
                    );
                } else if (stripped === "oct") {
                    return Number.parseInt(currentValue.toString(8));
                } else if (stripped === "bksp") {
                    if (currentValue < 10) return 0;
                    return Number.parseInt(currentValue.toString().slice(0, -1));
                } else {
                    if (currentValue === 0) return Number.parseInt(stripped);
                    return Number.parseInt(`${currentValue}${stripped}`);
                }
            };

            const getPermutationsWithRepetitions = (
                instructions: string[],
                maxLength: number
            ): string[][] => {
                const result: string[][] = [];

                const backtrack = (current: string[]) => {
                    if (current.length > 0) {
                        result.push([...current]);
                    }

                    if (current.length === maxLength) {
                        return;
                    }

                    for (let i = 0; i < instructions.length; i++) {
                        current.push(instructions[i]!);
                        backtrack(current);
                        current.pop();
                    }
                };

                backtrack([]);
                return result;
            };

            const instructions = input.split(" ");
            const combinations = getPermutationsWithRepetitions(instructions, 3);

            const results = new Set<number>();
            for (const combination of combinations) {
                let total = 0;
                for (const instruction of combination) {
                    total = evaluateInstruction(total, instruction);
                }
                results.add(total);
            }

            return results
                .values()
                .toArray()
                .reduce((acc, a) => acc + a);
        }
    },

    part2: {
        expectedResult: { example: 35_332_647, full: 41_404_222 },

        solve: (input: string): number => {
            const evaluateInstruction = (currentValue: number, instruction: string): number => {
                const stripped = instruction.slice(1, -1);

                let result = 0;

                if (stripped.startsWith("*")) {
                    result = currentValue * Number.parseInt(stripped.slice(1));
                } else if (stripped.startsWith("/")) {
                    result = Math.floor(currentValue / Number.parseInt(stripped.slice(1)));
                } else if (stripped.includes("->")) {
                    const a = Number.parseInt(stripped[0]!);
                    const b = Number.parseInt(stripped[stripped.length - 1]!);
                    result = Number.parseInt(
                        currentValue.toString().replaceAll(a.toString(), b.toString())
                    );
                } else if (stripped === "oct") {
                    result = Number.parseInt(currentValue.toString(8));
                } else if (stripped === "bksp") {
                    if (currentValue < 10) result = 0;
                    else result = Number.parseInt(currentValue.toString().slice(0, -1));
                } else {
                    if (currentValue === 0) result = Number.parseInt(stripped);
                    result = Number.parseInt(`${currentValue}${stripped}`);
                }

                if (result > 9999) return currentValue;

                return result;
            };

            const instructions = input.split(" ");

            let toVisit = [0];
            const results = new Set([0]);
            while (toVisit.length > 0) {
                const current = toVisit.pop()!;

                for (const instruction of instructions) {
                    const result = evaluateInstruction(current, instruction);

                    if (!results.has(result)) {
                        results.add(result);
                        toVisit.push(result);
                    }
                }
            }

            return results
                .values()
                .toArray()
                .reduce((acc, a) => acc + a);
        }
    }
};
