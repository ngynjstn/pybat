"""Validate every PyBat test case against the SHIPPED reference solution.

The `solution` field of each problem in problems.js is the single source of truth:
this script runs each shipped solution against its tests, mirroring the in-browser
runner's comparison semantics (strict bool, float tolerance 1e-6, otherwise ==).
It also confirms every debug `starter` actually fails (so there's a real bug to fix)
and that every problem carries concepts/solution/explanation metadata.

Run from the .dist directory after re-exporting problems.json (see run note below).
"""
import json


def compare(got, exp):
    if isinstance(got, bool) != isinstance(exp, bool):
        return False
    if isinstance(exp, float) or isinstance(got, float):
        try:
            return abs(got - exp) < 1e-6
        except TypeError:
            return False
    return got == exp


def runs_all_tests(code, tests):
    """Return list of failure strings for `code` against `tests` (empty == all pass)."""
    env = {}
    exec(code, env)
    fails = []
    for call, expected in tests:
        exp_val = eval(expected, {})
        got_val = eval(call, env)
        if not compare(got_val, exp_val):
            fails.append(f"{call} -> got {got_val!r}, expected {exp_val!r}")
    return fails


def main():
    with open("problems.json", encoding="utf-8") as f:
        sets = json.load(f)

    failures = []
    n_tests = 0
    seen_ids = set()

    for s in sets:
        for p in s["problems"]:
            pid = p["id"]
            ref = f"{s['id']}/{pid}"
            if pid in seen_ids:
                failures.append(f"DUPLICATE problem id: {pid}")
            seen_ids.add(pid)

            # Metadata completeness.
            for field in ("concepts", "solution", "explanation"):
                if not p.get(field):
                    failures.append(f"{ref}: missing/empty '{field}'")
            if "solution" not in p:
                continue

            # The shipped solution must pass every test.
            n_tests += len(p["tests"])
            try:
                fails = runs_all_tests(p["solution"], p["tests"])
            except Exception as e:
                failures.append(f"{ref}: solution crashed: {type(e).__name__}: {e}")
                continue
            for fmsg in fails:
                failures.append(f"{ref}: {fmsg}")

    # Every debug starter must FAIL at least one test (otherwise nothing to debug).
    for s in sets:
        if not s.get("debug"):
            continue
        for p in s["problems"]:
            ref = f"{s['id']}/{p['id']}"
            try:
                fails = runs_all_tests(p["starter"], p["tests"])
                if not fails:
                    failures.append(f"{ref}: buggy starter PASSES all tests — nothing to debug!")
            except Exception:
                pass  # a starter that raises is definitely broken — fine

    n_problems = sum(len(s["problems"]) for s in sets)
    print(f"checked {n_tests} test cases across {n_problems} problems in {len(sets)} sets")
    if failures:
        print(f"\n{len(failures)} FAILURES:")
        for f_ in failures:
            print("  -", f_)
        raise SystemExit(1)
    print("ALL OK — every shipped solution passes its tests, every debug starter fails, metadata complete.")


if __name__ == "__main__":
    main()
