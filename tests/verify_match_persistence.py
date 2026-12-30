#!/usr/bin/env python3
"""Playwright verification for Bao Chess active match persistence & boot restore."""

import functools
import http.server
import json
import os
import socketserver
import threading
import time
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

REPO_ROOT = Path(__file__).resolve().parent.parent
SCREENSHOT_PATH = os.environ.get("BAO_SCREENSHOT_PATH", "/tmp/bao-chess-restored-match.png")


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):  # noqa: A002
        pass


def start_static_server(directory: Path):
    handler = functools.partial(QuietHandler, directory=str(directory))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    return httpd, port


def sq_selector(r: int, c: int) -> str:
    return f'.sq[data-r="{r}"][data-c="{c}"]'


def play_white_move(page, fr: int, fc: int, tr: int, tc: int):
    page.locator(sq_selector(fr, fc)).click()
    page.locator(sq_selector(tr, tc)).click()


def wait_for_white_turn_after_move(page, expected_rows: int):
    expect(page.locator(".move-row")).to_have_count(expected_rows, timeout=5000)
    # Wait until the last row's Black SAN cell is non-empty and turn pill returns to White
    last_black_cell = page.locator(".move-row").nth(expected_rows - 1).locator("span").nth(2)
    expect(last_black_cell).not_to_have_text("", timeout=5000)
    expect(page.locator("#turn-status-pill")).to_have_text(
        __import__("re").compile(r"^(Your turn|Check!)$"), timeout=5000
    )


def get_board_snapshot(page):
    return page.evaluate(
        """() => {
            const out = [];
            document.querySelectorAll('#chessboard .sq').forEach((el) => {
                out.push({
                    r: Number(el.getAttribute('data-r')),
                    c: Number(el.getAttribute('data-c')),
                    aria: el.getAttribute('aria-label')
                });
            });
            return out;
        }"""
    )


def get_move_log_texts(page):
    return page.evaluate(
        """() => Array.from(document.querySelectorAll('#move-log-body .move-row')).map(
            (row) => row.textContent.trim()
        )"""
    )


def run_tests():
    httpd, port = start_static_server(REPO_ROOT)
    url = f"http://127.0.0.1:{port}/index.html"
    page_errors = []
    console_errors = []

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context(viewport={"width": 1280, "height": 860})
            page = context.new_page()
            page.on("pageerror", lambda exc: page_errors.append(str(exc)))
            page.on(
                "console",
                lambda msg: console_errors.append(msg.text) if msg.type == "error" else None,
            )

            # ------------------------------------------------------------------
            # 1. Mid-game reload on White's turn
            # ------------------------------------------------------------------
            page.goto(url, wait_until="domcontentloaded")
            page.evaluate("() => window.localStorage.clear()")
            page.reload(wait_until="domcontentloaded")

            expect(page.locator("#turn-counter")).to_have_text("Turn 1")
            expect(page.locator(".version-pill")).to_contain_text("v0.4")

            # Play 1. e4 (6,4 -> 4,4) and wait for Bao reply
            play_white_move(page, 6, 4, 4, 4)
            wait_for_white_turn_after_move(page, 1)

            # Play 2. d4 (6,3 -> 4,3) and wait for Bao reply
            play_white_move(page, 6, 3, 4, 3)
            wait_for_white_turn_after_move(page, 2)

            expect(page.locator("#turn-counter")).to_have_text("Turn 2")
            saved_raw = page.evaluate("() => window.localStorage.getItem('bao_chess_match_v1')")
            assert saved_raw is not None, "Expected bao_chess_match_v1 to be saved after moves"
            saved_obj = json.loads(saved_raw)
            assert saved_obj["turn"] == "w", f"Expected saved turn 'w', got {saved_obj['turn']}"
            assert len(saved_obj["moveLog"]) == 2

            board_before = get_board_snapshot(page)
            moves_before = get_move_log_texts(page)

            # Reload on White's turn
            page.reload(wait_until="domcontentloaded")

            expect(page.locator("#turn-counter")).to_have_text("Turn 2")
            expect(page.locator("#toast")).not_to_have_class(
                __import__("re").compile(r"\bis-hidden\b")
            )
            expect(page.locator("#toast")).to_contain_text("Resumed your active match (Turn 2).")
            assert get_board_snapshot(page) == board_before, "Board mismatch after White-turn reload"
            assert get_move_log_texts(page) == moves_before, "Move log mismatch after White-turn reload"

            # Capture visual verification screenshot of restored match with toast
            if SCREENSHOT_PATH:
                page.screenshot(path=SCREENSHOT_PATH, full_page=True)

            # Continue playing after reload: 3. Nf3 (7,6 -> 5,5)
            play_white_move(page, 7, 6, 5, 5)
            wait_for_white_turn_after_move(page, 3)
            expect(page.locator("#turn-counter")).to_have_text("Turn 3")
            print("PASS 1: Mid-game reload on White's turn restores board, log, toast, and play continues.")

            # ------------------------------------------------------------------
            # 2. Mid-game reload on Black's turn (Bao auto-resumes thinking)
            # ------------------------------------------------------------------
            page.locator("#btn-new-game").click()
            expect(page.locator("#turn-counter")).to_have_text("Turn 1")

            # Play 1. e4 and immediately reload while turn === "b" (within Bao's 450-700ms delay)
            play_white_move(page, 6, 4, 4, 4)
            saved_black = json.loads(
                page.evaluate("() => window.localStorage.getItem('bao_chess_match_v1')")
            )
            assert saved_black["turn"] == "b", f"Expected turn 'b' immediately after White move, got {saved_black['turn']}"

            page.reload(wait_until="domcontentloaded")
            expect(page.locator("#toast")).to_contain_text("Resumed your active match (Turn 1).")
            # Bao must automatically resume and play Black's move
            wait_for_white_turn_after_move(page, 1)
            saved_after_bao = json.loads(
                page.evaluate("() => window.localStorage.getItem('bao_chess_match_v1')")
            )
            assert saved_after_bao["turn"] == "w", "Expected Bao to complete move and switch turn to 'w'"
            assert saved_after_bao["moveLog"][0]["black"] != "", "Expected Black SAN recorded"
            print("PASS 2: Mid-game reload on Black's turn automatically resumes Bao's turn.")

            # ------------------------------------------------------------------
            # 3. Corrupted / tampered / terminal localStorage fallback
            # ------------------------------------------------------------------
            telemetry_seed = {
                "gamesFinished": 3,
                "wins": 2,
                "rageQuits": 1,
                "dignity": 77,
                "lastOutcome": "win",
                "winStreak": 1,
                "lossStreak": 0,
                "recentTitles": ["Certified Bot Conqueror"],
                "feedbackQueue": [],
            }
            page.evaluate(
                "(t) => window.localStorage.setItem('bao_chess_telemetry_v1', JSON.stringify(t))",
                telemetry_seed,
            )

            empty_board = [["" for _ in range(8)] for _ in range(8)]
            # Fool's mate board (White is checkmated on White's turn -> terminal)
            fools_mate_board = [
                ["br", "bn", "bb", "", "bk", "bb", "bn", "br"],
                ["bp", "bp", "bp", "bp", "", "bp", "bp", "bp"],
                ["", "", "", "", "", "", "", ""],
                ["", "", "", "", "bp", "", "", ""],
                ["", "", "", "", "", "", "wp", "bq"],
                ["", "", "", "", "", "wp", "", ""],
                ["wp", "wp", "wp", "wp", "wp", "", "", "wp"],
                ["wr", "wn", "wb", "wq", "wk", "wb", "wn", "wr"],
            ]
            # Insufficient material (K vs K)
            k_vs_k_board = [["" for _ in range(8)] for _ in range(8)]
            k_vs_k_board[0][4] = "bk"
            k_vs_k_board[7][4] = "wk"

            bad_payloads = [
                ("invalid-json", "{broken json"),
                (
                    "missing-white-king",
                    json.dumps(
                        {
                            "board": empty_board,
                            "turn": "w",
                            "castling": {"wK": False, "wQ": False, "bK": False, "bQ": False},
                            "epTarget": None,
                            "lastMove": None,
                            "moveLog": [{"num": 1, "white": "e4", "black": "e5"}],
                            "playerPawnsLost": 0,
                            "playerCaptures": 0,
                            "moveTimes": [1.0],
                        }
                    ),
                ),
                (
                    "terminal-checkmate",
                    json.dumps(
                        {
                            "board": fools_mate_board,
                            "turn": "w",
                            "castling": {"wK": True, "wQ": True, "bK": True, "bQ": True},
                            "epTarget": None,
                            "lastMove": {"fr": 0, "fc": 3, "tr": 4, "tc": 7},
                            "moveLog": [
                                {"num": 1, "white": "f3", "black": "e5"},
                                {"num": 2, "white": "g4", "black": "Qh4#"},
                            ],
                            "playerPawnsLost": 0,
                            "playerCaptures": 0,
                            "moveTimes": [1.0, 1.0],
                        }
                    ),
                ),
                (
                    "insufficient-material",
                    json.dumps(
                        {
                            "board": k_vs_k_board,
                            "turn": "w",
                            "castling": {"wK": False, "wQ": False, "bK": False, "bQ": False},
                            "epTarget": None,
                            "lastMove": None,
                            "moveLog": [{"num": 1, "white": "Ke2", "black": "Ke7"}],
                            "playerPawnsLost": 0,
                            "playerCaptures": 0,
                            "moveTimes": [1.0],
                        }
                    ),
                ),
            ]

            for label, payload in bad_payloads:
                page.evaluate(
                    "(val) => window.localStorage.setItem('bao_chess_match_v1', val)",
                    payload,
                )
                page.reload(wait_until="domcontentloaded")
                remaining = page.evaluate("() => window.localStorage.getItem('bao_chess_match_v1')")
                assert remaining is None, f"Case {label}: expected bao_chess_match_v1 to be cleared"
                expect(page.locator("#turn-counter")).to_have_text("Turn 1")
                expect(page.locator(".move-log-empty")).to_be_visible()
                expect(page.locator(sq_selector(6, 4))).to_have_attribute("aria-label", "e2 wp")
                expect(page.locator("#stat-finished")).to_have_text("Games finished: 3")
            print("PASS 3: Corrupted, tampered, and terminal snapshots clear storage and fall back safely while preserving telemetry.")

            # ------------------------------------------------------------------
            # 4. State clearing after #btn-new-game and endMatch() (#btn-rage-quit)
            # ------------------------------------------------------------------
            play_white_move(page, 6, 4, 4, 4)
            wait_for_white_turn_after_move(page, 1)
            assert page.evaluate("() => window.localStorage.getItem('bao_chess_match_v1')") is not None

            # Click New Game -> must clear match storage
            page.locator("#btn-new-game").click()
            assert page.evaluate("() => window.localStorage.getItem('bao_chess_match_v1')") is None
            page.reload(wait_until="domcontentloaded")
            expect(page.locator("#turn-counter")).to_have_text("Turn 1")
            expect(page.locator(".move-log-empty")).to_be_visible()

            # Play a move, then trigger endMatch('ragequit') via #btn-rage-quit
            play_white_move(page, 6, 4, 4, 4)
            wait_for_white_turn_after_move(page, 1)
            assert page.evaluate("() => window.localStorage.getItem('bao_chess_match_v1')") is not None

            page.locator("#btn-rage-quit").click()
            expect(page.locator("#roast-modal-backdrop")).not_to_have_class(
                __import__("re").compile(r"\bis-hidden\b")
            )
            assert page.evaluate("() => window.localStorage.getItem('bao_chess_match_v1')") is None
            expect(page.locator("#stat-ragequits")).to_have_text("Rage-quits: 2")

            page.reload(wait_until="domcontentloaded")
            expect(page.locator("#turn-counter")).to_have_text("Turn 1")
            expect(page.locator(".move-log-empty")).to_be_visible()
            expect(page.locator("#stat-ragequits")).to_have_text("Rage-quits: 2")
            print("PASS 4: #btn-new-game and endMatch() clear match state while preserving lifetime telemetry.")

            assert not page_errors, f"Uncaught page errors: {page_errors}"
            assert not console_errors, f"Console errors: {console_errors}"
            print("PASS 5: Zero page errors and zero console/CSP errors.")
            browser.close()
    finally:
        httpd.shutdown()
        httpd.server_close()


if __name__ == "__main__":
    run_tests()
