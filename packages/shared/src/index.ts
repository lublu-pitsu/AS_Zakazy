export type Id = string;
export type Operation<Input = unknown, Output = unknown> = (input: Input) => Promise<Output>;
