# Work is timed in processor seconds

Many agents share one computer, so a clock second also counts the work of the others. Every speed number and every limit on one is in processor seconds, added over all cores, plus the clock seconds of each wait. Only the queue for a processor is left out. A program is stopped when it hangs or never ends, and never because it is slow. Rejected: clock seconds, which change with the load, and a second number by the clock next to the first, which brings the load back as an excuse.
