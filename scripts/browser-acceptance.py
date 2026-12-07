"""Run the CHG-002 customer journey against a seeded, isolated local Worker."""

import argparse
from contextlib import closing
from pathlib import Path
import sqlite3

from playwright.sync_api import Error, expect, sync_playwright


def inventory(database: Path) -> tuple[int, int]:
    with closing(sqlite3.connect(f"{database.as_uri()}?mode=ro", uri=True)) as connection:
        row = connection.execute(
            "SELECT capacity, remaining_seats FROM events WHERE id = ?",
            ("evt-demo-001",),
        ).fetchone()
    if row is None:
        raise RuntimeError("The isolated D1 database needs the demo seed.")
    return row


def verify(port: int, database: Path) -> None:
    origin = f"http://127.0.0.1:{port}"
    capacity, before = inventory(database)
    if before != capacity or before < 3:
        raise RuntimeError("Start with the seeded demo event at full capacity.")

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        try:
            page = browser.new_page(viewport={"width": 390, "height": 844})
            page.route("**/*", lambda route: route.continue_()
                       if route.request.url.startswith(origin + "/") else route.abort())
            page.goto(origin)
            expect(page.get_by_role("heading", name="Global Event Tickets")).to_be_visible()
            search = page.get_by_role("searchbox")
            page.keyboard.press("Tab")
            expect(search).to_be_focused()
            search.fill("no-such-event")
            expect(page.get_by_text("No matching events.")).to_be_visible()
            search.fill("  CoNcErT  ")
            matches = page.get_by_label("Matching events").get_by_role("button")
            expect(matches).to_have_count(1)
            expect(matches).to_contain_text(f"{before} seats left")
            page.keyboard.press("Tab")
            expect(matches).to_be_focused()
            page.keyboard.press("Enter")
            page.get_by_label("Email", exact=True).fill("acceptance@example.invalid")
            page.get_by_role("spinbutton").fill("3")
            reserve_button = page.get_by_role("button", name="Reserve", exact=True)
            booking_url = origin + "/api/reservations"
            page.route(booking_url, lambda route: route.abort())
            reserve_button.click()
            expect(page.get_by_role("status")).to_contain_text("Contact support before booking again.")
            assert inventory(database)[1] == before, "Aborted request changed D1 inventory."
            page.unroute(booking_url)

            with page.expect_response(lambda response: response.url == origin + "/api/reservations"
                                      and response.request.method == "POST") as reservation:
                reserve_button.click()
            assert reservation.value.status == 201, "Expected reservation HTTP 201."
            expect(page.get_by_label("Reservation confirmation")).to_contain_text("Reserved 3")
            expect(matches).to_contain_text(f"{before - 3} seats left")
            _, booked = inventory(database)
            assert booked == before - 3, "D1 did not deduct three seats."

            id_field = page.get_by_label("Reservation ID")
            code_field = page.get_by_label("Private cancellation code")
            cancel_button = page.get_by_role("button", name="Cancel reservation")
            reservation_id, code = id_field.input_value(), code_field.input_value()
            assert reservation_id and code, "Receipt did not populate the cancellation form."
            assert page.evaluate(
                """code => ![location.href, document.cookie, JSON.stringify(localStorage),
                              JSON.stringify(sessionStorage)].some(value => value.includes(code))""",
                code,
            ), "The private code escaped the React session."
            cancel_url = f"{origin}/api/reservations/{reservation_id}/cancel"
            for expected_status in (200, 404):
                with page.expect_response(lambda response: response.url == cancel_url
                                          and response.request.method == "POST") as cancellation:
                    cancel_button.click()
                assert cancellation.value.status == expected_status, "Unexpected cancellation status."
                if expected_status == 200:
                    expect(id_field).to_be_empty()
                    expect(code_field).to_be_empty()
                    expect(matches).to_contain_text(f"{before} seats left")
                    id_field.fill(reservation_id)
                    code_field.fill(code)
                else:
                    expect(page.get_by_role("status")).to_contain_text("Reservation not found or code invalid.")
                _, restored = inventory(database)
                assert restored == before, "Cancellation left incorrect D1 inventory."
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), "Mobile overflow."
            print(f"Chromium {browser.version}; reserve 201; cancel 200; repeat 404; "
                  f"D1 seats {before} -> {booked} -> {before} -> {restored}")
        finally:
            browser.close()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("port", type=int, choices=range(1, 65536), metavar="PORT")
    parser.add_argument("state", type=Path, metavar="WRANGLER_STATE_DIRECTORY")
    args = parser.parse_args()
    candidates = [
        database for database in (args.state / "v3" / "d1").glob("*/*.sqlite")
        if database.name != "metadata.sqlite"
    ]
    if len(candidates) != 1:
        parser.error("Expected a single local D1 database in the supplied state directory.")
    try:
        verify(args.port, candidates[0].resolve())
    except (Error, AssertionError, RuntimeError, sqlite3.Error):
        parser.exit(1, "Browser acceptance failed. Inspect the isolated Worker and seed state.\n")


if __name__ == "__main__":
    main()
