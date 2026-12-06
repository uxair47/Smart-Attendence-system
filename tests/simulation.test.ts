import { describe, expect, it } from "vitest";
import fixture from "../data/demo/fixture.json";
import { counts, finalise, scan, simulatedSummary, startSimulation } from "../src/lib/demo/attendance-simulation";

const meeting = { id: "m-1-1-6", offeringId: "off-1-1", date: "2026-11-10" };
const roster = [{ id: "s1-03", name: "Demo Student 1-03", enrollment: "DEMO-S1-03" }, { id: "s1-04", name: "Demo Student 1-04", enrollment: "DEMO-S1-04" }];
describe("local attendance simulation", () => {
  it("keeps unmarked students pending until finalization and counts only finalized classes", () => {
    const active = startSimulation(meeting, 1000);
    expect(counts(active, roster)).toEqual({ present: 0, absent: 0, pending: 2 });
    const scanned = scan(active, "s1-03", roster, 2000);
    expect(scanned.outcome).toBe("success");
    const marked = scanned.session!;
    expect(counts(marked, roster)).toEqual({ present: 1, absent: 0, pending: 1 });
    expect(simulatedSummary(fixture, marked, roster, "s1-03", meeting.offeringId, "2026-11").total).toBe(0);
    const closed = { ...marked, state: "closed" as const };
    expect(scan(closed, "s1-04", roster, 3000).outcome).toBe("closed");
    const done = finalise(closed, roster);
    expect(counts(done, roster)).toEqual({ present: 1, absent: 1, pending: 0 });
    expect(simulatedSummary(fixture, done, roster, "s1-03", meeting.offeringId, "2026-11")).toMatchObject({ present: 1, total: 1 });
    expect(simulatedSummary(fixture, done, roster, "s1-04", meeting.offeringId, "2026-11")).toMatchObject({ present: 0, total: 1 });
  });
  it("does not change the session for duplicate, expired, ineligible or network outcomes", () => {
    const active = startSimulation(meeting, 1000);
    const marked = scan(active, "s1-03", roster, 2000).session!;
    expect(scan(marked, "s1-03", roster, 3000).outcome).toBe("duplicate");
    expect(scan(active, "s1-04", roster, 2000, "expired").outcome).toBe("expired");
    expect(scan(active, "outside", roster, 2000).outcome).toBe("ineligible");
    expect(scan(active, "s1-04", roster, 2000, "permission").outcome).toBe("permission");
    expect(scan(active, "s1-04", roster, 2000, "network").session).toEqual(active);
  });
});
