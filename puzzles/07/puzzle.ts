import type { PuzzleSolver } from "../../core";

export const solve: PuzzleSolver = {
    part1: {
        expectedResult: { example: "10185,13797", full: "10976,14391" },

        solve: (input: string): string => {
            type ExactInstruction = { type: "exact"; x: number; y: number };
            type FromInstruction = { type: "from"; x: number; y: number; from: string };
            type BetweenInstruction = { type: "between"; a: string; b: string };
            type Instruction = { location: string } & (
                ExactInstruction | FromInstruction | BetweenInstruction
            );

            const instructions: Instruction[] = [];

            for (const line of input.split("\n")) {
                if (line.includes("at")) {
                    const [, location, x, y] = line.match(/(\w+).+?(\d+),(\d+)/)!;
                    instructions.push({
                        type: "exact",
                        location: location!,
                        x: parseInt(x!),
                        y: parseInt(y!)
                    });
                } else if (line.includes("from")) {
                    const [, location, x, y, from] = line.match(
                        /(\w+).+?([+-]\d+),([+-]\d+).* (\w+)/
                    )!;
                    instructions.push({
                        type: "from",
                        location: location!,
                        x: parseInt(x!),
                        y: parseInt(y!),
                        from: from!
                    });
                } else {
                    const [, location, a, b] = line.match(/(\w+).+?(\w+) and (\w+)/)!;
                    instructions.push({ type: "between", location: location!, a: a!, b: b! });
                }
            }

            const resolveInstruction = (instruction: Instruction): [number, number] => {
                if (instruction.type === "exact") return [instruction.x, instruction.y];

                if (instruction.type === "from") {
                    const target = instructions.find((i) => i.location === instruction.from)!;
                    const from = resolveInstruction(target);

                    return [from[0] + instruction.x, from[1] + instruction.y];
                }

                const targetA = instructions.find((i) => i.location === instruction.a)!;
                const targetB = instructions.find((i) => i.location === instruction.b)!;

                const a = resolveInstruction(targetA);
                const b = resolveInstruction(targetB);

                return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
            };

            const shovelInstruction = instructions.filter((i) => i.location === "SHOVEL")[0]!;
            const coords = resolveInstruction(shovelInstruction);

            return `${coords[0]},${coords[1]}`;
        }
    },

    part2: {
        expectedResult: { example: "0", full: "0" },

        solve: (input: string): string => {
            return "oof";
        }
    }
};
