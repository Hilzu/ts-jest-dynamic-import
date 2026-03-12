import { f } from "./importer";

it("tests", async () => {
  const res = await f();
  expect(res).toBe("world");
});
