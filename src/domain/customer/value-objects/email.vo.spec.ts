import { describe, expect, it } from "@jest/globals";
import { EmailVO } from "./email.vo";

describe("EmailVO", () => {
  it("Should create a valid email", () => {
    const emailValid = "teste@gmail.com";
    const emailVO = EmailVO.create(emailValid);
    expect(emailVO).toBeInstanceOf(EmailVO);
  });

  it("Should throw if Email is empty", () => {
    expect(() => EmailVO.create(undefined as any)).toThrow("Email is required");
  });

  it("Should throw if email not is string", () => {
    expect(() => EmailVO.create(12 as any)).toThrow("Email is required");
  });

  it("Should throw if Email is invalid", () => {
    expect(() => EmailVO.create("teste")).toThrow("Email is invalid");
  });
});
