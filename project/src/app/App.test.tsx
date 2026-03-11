import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, vi } from "vitest";
import { useSquadStore } from "../store/use-squad-store";
import App from "./App";

beforeEach(() => {
  localStorage.clear();
  useSquadStore.getState().reset();
});

it("renders the squad builder shell", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: /squad maker/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /바로 시작하기/i })).toBeInTheDocument();
});

it("adds attendees and assigns starter and substitute for a position", async () => {
  const user = userEvent.setup();

  render(<App />);

  await user.click(screen.getByRole("button", { name: /바로 시작하기/i }));
  await user.type(screen.getByLabelText(/참석자 추가/i), "Kim");
  await user.click(screen.getByRole("button", { name: /명단에 추가/i }));
  await user.type(screen.getByLabelText(/참석자 추가/i), "Lee");
  await user.click(screen.getByRole("button", { name: /명단에 추가/i }));
  await user.type(screen.getByLabelText(/참석자 추가/i), "Park");
  await user.click(screen.getByRole("button", { name: /명단에 추가/i }));

  await user.click(screen.getByRole("button", { name: /스쿼드 등록/i }));
  await user.click(screen.getByRole("button", { name: /gk 열기/i }));
  const gkDialog = screen.getByRole("dialog", { name: /gk 배치 팝업/i });
  await user.click(within(gkDialog).getByRole("button", { name: /선발 Kim/i }));
  await user.click(within(gkDialog).getByRole("button", { name: /교체 Lee/i }));
  await user.click(screen.getByRole("button", { name: /포지션 저장/i }));

  await user.click(screen.getByRole("button", { name: /lb 열기/i }));
  const lbDialog = screen.getByRole("dialog", { name: /lb 배치 팝업/i });
  expect(within(lbDialog).queryByRole("button", { name: /선발 Kim/i })).not.toBeInTheDocument();
  expect(within(lbDialog).queryByRole("button", { name: /선발 Lee/i })).not.toBeInTheDocument();
  expect(within(lbDialog).getByRole("button", { name: /선발 Park/i })).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: /출전 현황/i }));
  expect(screen.getAllByText("Kim").length).toBeGreaterThan(0);
  expect(screen.getAllByText("Lee").length).toBeGreaterThan(0);
  expect(screen.getAllByText("0.5쿼터").length).toBe(2);
});

it("resets attendee list and squads when full reset is confirmed", async () => {
  const user = userEvent.setup();
  const confirmSpy = vi.spyOn(window, "confirm").mockReturnValue(true);

  render(<App />);

  await user.click(screen.getByRole("button", { name: /바로 시작하기/i }));
  await user.type(screen.getByLabelText(/참석자 추가/i), "Kim");
  await user.click(screen.getByRole("button", { name: /명단에 추가/i }));
  expect(screen.getAllByDisplayValue("Kim").length).toBeGreaterThan(0);

  await user.click(screen.getByRole("button", { name: /전체 초기화/i }));
  expect(confirmSpy).toHaveBeenCalled();
  expect(screen.queryAllByDisplayValue("Kim").length).toBe(0);

  confirmSpy.mockRestore();
});

it("resets only the selected quarter when quarter reset is confirmed", async () => {
  const user = userEvent.setup();
  const confirmSpy = vi.spyOn(window, "confirm").mockReturnValue(true);

  render(<App />);
  await user.click(screen.getByRole("button", { name: /바로 시작하기/i }));
  await user.type(screen.getByLabelText(/참석자 추가/i), "Kim");
  await user.click(screen.getByRole("button", { name: /명단에 추가/i }));
  await user.click(screen.getByRole("button", { name: /스쿼드 등록/i }));
  await user.click(screen.getByRole("button", { name: /gk 열기/i }));
  const gkDialog = screen.getByRole("dialog", { name: /gk 배치 팝업/i });
  await user.click(
    within(gkDialog).getAllByRole("button", {
      name: /선발 Kim/i,
    })[0],
  );
  await user.click(screen.getByRole("button", { name: /포지션 저장/i }));
  expect(screen.getByRole("button", { name: /gk 열기/i })).toHaveTextContent("Kim");

  await user.click(screen.getByRole("button", { name: /q1 초기화/i }));
  expect(confirmSpy).toHaveBeenCalled();
  expect(screen.getByRole("button", { name: /gk 열기/i })).toHaveTextContent("선발");

  confirmSpy.mockRestore();
});
