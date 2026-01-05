import { describe, expect, it } from "@jest/globals";
import { NameVO } from "./name.vo";

describe("NameVO", () => {
  it("Should create a name valid", () => {
    const nameValid = "marcelo";
    const nameVO = NameVO.create(nameValid);
    expect(nameVO).toBeInstanceOf(NameVO);
  });

  it("Should throw if name is empty", () => {
    const nameInvalid = undefined as any;
    expect(() => NameVO.create(nameInvalid)).toThrow("Name is required");
  });

  it("Should throw if name is other type", () => {
    const nameInvalid = 12 as any;
    expect(() => NameVO.create(nameInvalid)).toThrow("Name is required");
  });

  it("Should throw if name length less than three characters", () => {
    const nameInvalid = "1".repeat(2);
    expect(() => NameVO.create(nameInvalid)).toThrow(
      "Name must be at least 3 characters long"
    );
  });

  it("Should throw if name length greater than hundred characters", () => {
    const nameInvalid = "1".repeat(101);
    expect(() => NameVO.create(nameInvalid)).toThrow(
      "Name must be at most 100 characters long"
    );
  });
});
