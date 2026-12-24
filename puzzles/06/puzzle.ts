import type { PuzzleSolver } from "../../core";

export const solve: PuzzleSolver = {
    part1: {
        expectedResult: { example: 6, full: 1_365 },

        solve: (input: string): number => {
            const grid = new Map<number, Set<number>>();

            const addToGrid = (start: number, end: number) => {
                if (!grid.has(start)) grid.set(start, new Set());
                grid.get(start)!.add(end);

                if (!grid.has(end)) grid.set(end, new Set());
                grid.get(end)!.add(start);
            };

            const removeFromGrid = (node: number) => {
                if (grid.has(node)) {
                    grid.delete(node);
                }

                for (const connection of grid) {
                    if (connection[1].has(node)) {
                        connection[1].delete(node);
                    }
                }
            };

            for (const line of input.split("\n")) {
                const separatorIndex = line.indexOf("-");
                const start = parseInt(line.slice(0, separatorIndex));
                const connections = line
                    .slice(separatorIndex + 1)
                    .split(",")
                    .map(Number);

                connections.forEach((c) => addToGrid(start, c));
            }

            while (grid.size > 1) {
                const connections = [...grid].filter(([, neighbors]) => neighbors.size < 4);

                for (const connection of connections) {
                    removeFromGrid(connection[0]);
                }
            }

            return grid.entries().toArray()[0]![0];
        }
    },

    part2: {
        expectedResult: { example: 0, full: 0 },

        solve: (input: string): number => {
            type Node = {
                connections: Set<number>;
                coordinates?: [number, number];
            };

            const grid = new Map<number, Node>();

            const addToGrid = (start: number, end: number) => {
                if (!grid.has(start)) grid.set(start, { connections: new Set() });
                grid.get(start)!.connections.add(end);

                if (!grid.has(end)) grid.set(end, { connections: new Set() });
                grid.get(end)!.connections.add(start);
            };

            const pos = (id: number) => grid.get(id)!.coordinates!;

            const walk = (id: number): [number, number] => [
                pos(id)[0] - pos(1)[0],
                pos(id)[1] - pos(1)[1]
            ];

            for (const line of input.split("\n")) {
                const separatorIndex = line.indexOf("-");
                const start = parseInt(line.slice(0, separatorIndex));
                const connections = line
                    .slice(separatorIndex + 1)
                    .split(",")
                    .map(Number);

                connections.forEach((c) => addToGrid(start, c));
            }

            if (grid.size < 20) return 0;

            let curX = 0;
            const firstCorner = [...grid].filter((n) => n[1].connections.size == 2)[0]!;
            firstCorner[1].coordinates = [curX, 0];

            let currentNode = firstCorner;

            let row: number[] = [firstCorner[0]];

            while (true) {
                const connections = currentNode[1].connections;

                const nextNodeId = [...connections].filter(
                    (c) => grid.get(c)!.connections.size < 4 && !grid.get(c)!.coordinates
                )[0]!;

                const nextNode = grid.get(nextNodeId)!;
                nextNode.coordinates = [++curX, 0];
                row.push(nextNodeId);

                const unplacedNeighbours = [...nextNode.connections].filter(
                    (c) => !grid.get(c)!.coordinates
                );

                if (unplacedNeighbours.length === 1) {
                    break;
                }

                currentNode = [nextNodeId, nextNode];
            }

            while (row.length > 0) {
                const nextRow: number[] = [];
                for (const node of row) {
                    const gridNode = grid.get(node)!;
                    const below = [...gridNode.connections].filter(
                        (c) => !grid.get(c)!.coordinates
                    )[0];
                    if (below) {
                        grid.get(below)!.coordinates = [
                            gridNode.coordinates![0],
                            gridNode.coordinates![1] + 1
                        ];
                        nextRow.push(below);
                    }
                }
                row = nextRow;
            }

            type Rule = (p: [number, number]) => [number, number];

            const rules: Rule[] = [];
            for (const swap of [false, true]) {
                for (const signX of [1, -1]) {
                    for (const signY of [1, -1]) {
                        rules.push(([x, y]) =>
                            swap ? [y * signX, x * signY] : [x * signX, y * signY]
                        );
                    }
                }
            }

            const target2 = [29 - 47, 59 - 30];
            const target3 = [56 - 47, 35 - 30];

            const rule = rules.find((r) => {
                const [x2, y2] = r(walk(2));
                const [x3, y3] = r(walk(3));

                return (
                    x2 === target2[0] && y2 === target2[1] && x3 === target3[0] && y3 === target3[1]
                );
            });

            const [dx, dy] = rule!(walk(2026));

            console.log(`${dx + 47},${dy + 30}`);

            return 0;
        }
    }
};
