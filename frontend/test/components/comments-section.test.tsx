import { describe, expect, mock, spyOn, test } from "bun:test";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CommentsSection } from "@/components/comments-section";
import { jsonResponse, mockApi, mockFetch } from "../fetch";
import { anonymousComment, apiComment, samComment } from "../fixtures";

const ID = "ukc2102-03600";
const COMMENTS_PATH = `/api/v1/bathing-water/${ID}/comments`;
const commentBox = () => screen.getByRole("textbox", { name: "Your comment" });
const nameBox = () => screen.getByRole("textbox", { name: "Your name (optional)" });
const postButton = () => screen.getByRole("button", { name: "Post comment" });

describe("CommentsSection", () => {
  test("lists a bathing water's comments, newest first, with author and time", async () => {
    const fetch = mockApi({ comments: { [ID]: [anonymousComment, samComment] } });
    render(<CommentsSection eubwid={ID} />);

    expect(screen.getByRole("status", { name: "Loading comments" })).toBeInTheDocument();

    const items = await screen.findAllByRole("listitem");
    expect(fetch.mock.calls[0][0]).toBe(COMMENTS_PATH);
    expect(items.map((item) => item.textContent)).toEqual([
      expect.stringContaining("Calm and clear"),
      expect.stringContaining("Freezing but lovely"),
    ]);
    expect(within(items[0]).getByText("Anonymous")).toBeInTheDocument();
    expect(within(items[1]).getByText("Sam")).toBeInTheDocument();
    expect(within(items[1]).getByText("Saturday 22 June 2024 at 08:29")).toHaveAttribute("dateTime", samComment.createdAt);
  });

  test("invites the first comment when there are none", async () => {
    mockApi();
    render(<CommentsSection eubwid={ID} />);

    expect(await screen.findByText("No comments yet")).toBeInTheDocument();
  });

  test("says when the comments can't be loaded", async () => {
    const consoleError = spyOn(console, "error").mockImplementation(() => {});
    mockFetch(() => jsonResponse({}, 500));
    render(<CommentsSection eubwid={ID} />);

    expect(await screen.findByRole("alert")).toHaveTextContent("We couldn't load the comments right now");
    consoleError.mockRestore();
  });

  test("posts a comment, then fetches the comments again to show it", async () => {
    const user = userEvent.setup();
    const stored = [apiComment(samComment)];
    const fetch = mockFetch((_url, init) => {
      if (init?.method !== "POST") return jsonResponse(stored);
      const { content, author } = JSON.parse(String(init.body));
      stored.push({ id: 3, content, author, created_at: "2024-06-24T10:00:00Z" });
      return new Response(null, { status: 201 });
    });
    render(<CommentsSection eubwid={ID} />);
    await screen.findByText("Freezing but lovely");

    expect(postButton()).toBeDisabled();
    await user.type(commentBox(), "  Lovely swim  ");
    await user.type(nameBox(), " Jo ");
    await user.click(postButton());

    expect(await screen.findByText("Lovely swim")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")[0]).toHaveTextContent("Jo");
    expect(screen.getByText("Thanks! Your comment has been posted.")).toBeInTheDocument();
    expect(commentBox()).toHaveValue("");
    expect(nameBox()).toHaveValue("");

    const [url, init] = fetch.mock.calls[1];
    expect(url).toBe(COMMENTS_PATH);
    expect(init?.method).toBe("POST");
    expect(JSON.parse(String(init?.body))).toEqual({ content: "Lovely swim", author: "Jo" });
    expect(fetch.mock.calls[2][0]).toBe(COMMENTS_PATH);
  });

  test("keeps what you wrote and says so when posting fails", async () => {
    const user = userEvent.setup();
    const consoleError = spyOn(console, "error").mockImplementation(() => {});
    mockFetch((_url, init) => (init?.method === "POST" ? jsonResponse({}, 500) : jsonResponse([])));
    render(<CommentsSection eubwid={ID} />);
    await screen.findByText("No comments yet");

    await user.type(commentBox(), "Hello");
    await user.click(postButton());

    expect(await screen.findByText("Sorry, we couldn't post your comment. Please try again.")).toBeInTheDocument();
    expect(commentBox()).toHaveValue("Hello");
    expect(screen.getByText("No comments yet")).toBeInTheDocument();
    consoleError.mockRestore();
  });

  test("won't post a comment that's only spaces", async () => {
    const user = userEvent.setup();
    mockApi();
    render(<CommentsSection eubwid={ID} />);

    await user.type(commentBox(), "   ");

    expect(postButton()).toBeDisabled();
  });

  test("shows 'Posting…' while the comment is sent", async () => {
    const user = userEvent.setup();
    let respond: (response: Response) => void = () => {};
    let posted = false;
    mockFetch((_url, init) =>
      init?.method === "POST"
        ? new Promise<Response>((resolve) => (respond = resolve))
        : jsonResponse(posted ? [apiComment(samComment)] : []),
    );
    render(<CommentsSection eubwid={ID} />);

    await user.type(commentBox(), "Hello");
    await user.click(postButton());

    expect(screen.getByRole("button", { name: "Posting…" })).toBeDisabled();
    posted = true;
    respond(new Response(null, { status: 201 }));
    expect(await screen.findByText("Freezing but lovely")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Post comment" })).toBeInTheDocument();
  });

  test("ignores responses that arrive after it has gone", async () => {
    const consoleError = spyOn(console, "error").mockImplementation(mock());
    const responders: Array<(response: Response) => void> = [];
    mockFetch(() => new Promise<Response>((resolve) => responders.push(resolve)));

    render(<CommentsSection eubwid="first" />).unmount();
    render(<CommentsSection eubwid="second" />).unmount();
    responders[0](jsonResponse([apiComment(samComment)]));
    responders[1](jsonResponse({}, 500));
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(consoleError).not.toHaveBeenCalled();
    consoleError.mockRestore();
  });
});
