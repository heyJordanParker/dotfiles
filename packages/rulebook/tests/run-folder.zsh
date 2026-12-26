# Gives a test run one folder for all its files, and deletes it when the run ends or is stopped. The next run deletes the
# folder of a run that was killed. A test sources it before it makes its first file.
for left in /tmp/dotfiles-test.<->(N/); do kill -0 ${left##*.} 2>/dev/null || command rm -rf $left; done
export TMPDIR=/tmp/dotfiles-test.$$
mkdir $TMPDIR
# The Mac's mktemp leaves out TMPDIR unless its call names the whole path.
mktemp() { if [[ "$*" == */* ]]; then command mktemp "$@"; else command mktemp "$@" $TMPDIR/tmp.XXXXXX; fi; }
delete_run_folder() { cd /; command rm -rf $TMPDIR; }
zshexit_functions+=(delete_run_folder)
trap 'exit 143' TERM INT HUP
