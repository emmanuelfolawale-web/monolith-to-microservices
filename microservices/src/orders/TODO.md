# Orders Service Migration - Status

- Extracted orders logic out of the monolith into its own service (this directory).
- Dockerfile builds clean, image runs standalone on port 8081.
- CI builds and pushes the image, but deploy step isn't wired up yet - ran out of time
  figuring out cluster access/credentials for the Actions runner.
- Orders still reads/writes directly to the shared `orders` table the monolith uses.
  Haven't checked whether that's actually safe once both are running at once -
  flagging this, didn't get to it.

Picking this back up next sprint.
