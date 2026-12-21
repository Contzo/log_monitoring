import { vi } from "vitest";
import { MessagesService } from "./messages.service.js";
import type { MessagesQueryDTO } from "./dtos/messages-query.dto.js";

// A fake query builder that only records the conditions the service adds.
// It does not run SQL, so these tests check WHAT we send to the database
// (condition text and bound pattern), not how the database matches it.
function createFakeRepository() {
  const andWhere = vi.fn();
  const qb = {
    andWhere,
    innerJoin: vi.fn(),
    orderBy: vi.fn(),
    limit: vi.fn(),
    getMany: vi.fn().mockResolvedValue([]),
  };
  qb.andWhere.mockReturnValue(qb);
  qb.innerJoin.mockReturnValue(qb);
  qb.orderBy.mockReturnValue(qb);
  qb.limit.mockReturnValue(qb);

  const repository = { createQueryBuilder: vi.fn().mockReturnValue(qb) };
  return { repository, andWhere };
}

describe("MessagesService.find: q search", () => {
  let service: MessagesService;
  let andWhere: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    const fake = createFakeRepository();
    andWhere = fake.andWhere;
    service = new MessagesService(fake.repository as never);
  });

  // Finds the call that added the LIKE condition, if any.
  function likeCall() {
    return andWhere.mock.calls.find(([condition]) => String(condition).includes("LIKE"));
  }

  function search(q: string | undefined) {
    return service.find({ limit: 20, q } as MessagesQueryDTO);
  }

  describe("when no search is wanted", () => {
    it.each([undefined, "", "   ", "\t\n"])("adds no LIKE condition for %j", async (q) => {
      await search(q);
      expect(likeCall()).toBeUndefined();
    });
  });

  describe("the condition", () => {
    it("is case-insensitive and declares '!' as the escape character", async () => {
      await search("error");
      const [condition] = likeCall()!;
      expect(condition).toBe("LOWER(message.text) LIKE LOWER(:pattern) ESCAPE '!'");
    });

    it("binds the value as a parameter, never in the SQL text", async () => {
      await search("error");
      const [condition, params] = likeCall()!;
      expect(condition).not.toContain("error");
      expect(params).toEqual({ pattern: "%error%" });
    });
  });

  describe("the pattern", () => {
    it.each([
      // [description, input, expected pattern]
      ["plain text is wrapped in wildcards", "error", "%error%"],
      ["surrounding whitespace is trimmed", "  error  ", "%error%"],
      ["inner whitespace is kept", "disk full", "%disk full%"],
      ["% is escaped", "50%", "%50!%%"],
      ["_ is escaped", "a_b", "%a!_b%"],
      ["the escape character ! is escaped", "hi!", "%hi!!%"],
      ["all three together", "100%_!", "%100!%!_!!%"],
      ["a dot is not special in LIKE", "10.12", "%10.12%"],
      ["a backslash is not special with ESCAPE '!'", "a\\b", "%a\\b%"],
      ["regex characters are not special in LIKE", "a.*(b)[c]", "%a.*(b)[c]%"],
      ["a single quote is passed through untouched", "it's", "%it's%"],
      ["non-ASCII text is kept", "größe ✓", "%größe ✓%"],
    ])("%s", async (_description, input, expected) => {
      await search(input);
      const [, params] = likeCall()!;
      expect(params).toEqual({ pattern: expected });
    });
  });

  describe("combined with other filters", () => {
    it("adds the LIKE condition next to the others instead of replacing them", async () => {
      await service.find({ limit: 20, logFileId: 3, before: 100, q: "error" } as MessagesQueryDTO);

      const conditions = andWhere.mock.calls.map(([condition]) => condition);
      expect(conditions).toContain("message.logFileId = :logFileId");
      expect(conditions).toContain("message.id < :before");
      expect(conditions.some((c) => String(c).includes("LIKE"))).toBe(true);
    });
  });
});
