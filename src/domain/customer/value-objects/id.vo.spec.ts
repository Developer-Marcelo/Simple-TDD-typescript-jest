import { describe, expect, it } from "@jest/globals";
import { IdVO } from "./id.vo";

describe("IdVO", () => {
  it("Should create a valid id", () => {
    const id = "1".repeat(36);
    const idVO = IdVO.create(id);
    expect(idVO).toBeInstanceOf(IdVO);
  });

  it("Should throw if empty id", () => {
    const id = undefined as any;
    expect(() => IdVO.create(id)).toThrow("Id is required");
  });

  it("Should throw if id type not string", () => {
    const id = 12 as any;
    expect(() => IdVO.create(id)).toThrow("Id is required");
  });

  it("Should throw if id different of thirty six", () => {
    const id = "1".repeat(35);
    expect(() => IdVO.create(id)).toThrow("Id must be a UUID");
  });

  it("Expose id value", () => {
    const id = "1".repeat(36);
    const idVO = IdVO.create(id);
    expect(idVO.value).toBe(id);
  });
});
