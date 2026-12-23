# A full test suite takes less than 2 minutes, and agents run it while they build (not built)

Slow suites made agents run only the tests near their change, so a fault in another part showed only at the end. A full suite takes less than 2 minutes, and agents run all of it while they build. Rejected: running fewer tests because they are slow, which was the decision before this one.
