import { ValidateBy } from "class-validator";
import type {
  ValidationArguments,
  ValidationOptions,
} from "class-validator";

export function Match(
  property: string,
  options?: ValidationOptions,
) {
  return ValidateBy(
    {
      name: "match",
      validator: {
        validate: (value: unknown, args?: ValidationArguments) =>
          value ===
          (args?.object as Record<string, unknown>)[property],
      },
    },
    options,
  );
}