import { beforeEach, expect, it } from "vitest";
import { useSquadStore } from "./use-squad-store";

beforeEach(() => {
  useSquadStore.getState().reset();
});

it("adds attendees and assigns a starter", () => {
  const store = useSquadStore.getState();

  store.addAttendee("Kim");

  const attendeeId = useSquadStore.getState().attendees[0]?.id;

  expect(attendeeId).toBeDefined();

  store.assignStarter({
    quarterId: "Q1",
    positionId: "GK",
    attendeeId: attendeeId!,
  });

  expect(useSquadStore.getState().quarters.Q1.assignments.GK.starterId).toBe(
    attendeeId,
  );
});
