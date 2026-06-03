import { scaleLinear, type ScaleLinear } from "d3";

export type ParsedFunction = {
    expression: string;
    evaluate: (x: number) => number;
};

export const supportedFunctionExamples = ["x^2", "x^3", "sin(x)", "cos(x)", "tan(x)", "e^x", "log(x)"];

export function parseFunction(expression: string): ParsedFunction {
    const cleaned = expression.toLowerCase().replace(/\s+/g, "");

    if (cleaned === "x^2") {
        return { expression, evaluate: (x) => x ** 2 };
    }

    if (cleaned === "x^3") {
        return { expression, evaluate: (x) => x ** 3 };
    }

    if (cleaned === "sin(x)") {
        return { expression, evaluate: Math.sin };
    }

    if (cleaned === "cos(x)") {
        return { expression, evaluate: Math.cos };
    }

    if (cleaned === "tan(x)") {
        return { expression, evaluate: Math.tan };
    }

    if (cleaned === "e^x" || cleaned === "exp(x)") {
        return { expression, evaluate: Math.exp };
    }

    if (cleaned === "log(x)" || cleaned === "ln(x)") {
        return { expression, evaluate: (x) => (x > 0 ? Math.log(x) : Number.NaN) };
    }

    throw new Error("Unsupported function. Try x^2, x^3, sin(x), cos(x), tan(x), e^x, or log(x).");
}

export type GraphDimensions = {
    width: number;
    height: number;
};

export type GraphScales = {
    xScale: ScaleLinear<number, number>;
    yScale: ScaleLinear<number, number>;
    xDomain: [number, number];
    yDomain: [number, number];
};
