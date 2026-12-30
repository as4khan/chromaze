# Chromaze handoff

The isolated Milestone 3.0 candidate is based on main `939a78b`. The original checkout at `53f2a47` remains the recovery source. The private backup contains a base bundle, binary patch, file copies and hashes, and the independent restore rehearsal.

## Completed batches

- T01 verified 23 modified tracked paths and 41 untracked paths, including the roadmap.
- T02 integrated Connections with main's CI and Restart confirmation. The integration suite passed 151 tests before audit fixes.
- T03 to T05 passed 13 focused tests. The gate regression uses real Level 21 movement and the rendering component with the fade held at frame zero. CLI tests cover swapped published order, aliased files, and explicit refresh to a separate report.
- T06 automated checks passed with 153 tests and 25 valid levels. iOS and Android Hermes exports succeeded with all 24 mechanism sprites. Strict mode flagged only 10/12 and 12/15. The Expo SDK 58 alignment updated eight direct dependencies. The candidate has its own dependency installation, and Expo's live alignment check passes.

## Open gates

- The maintainer confirmed a physical-phone pass on one platform and approved release with the second platform pending. The tested platform and device model were not supplied. Track the remaining physical acceptance in [Device QA](docs/DEVICE-QA.md).
- T07 to T10 depend on T06. Publication and merge require separate approval.
