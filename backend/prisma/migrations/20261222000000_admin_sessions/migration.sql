CREATE TABLE "admin_sessions" (
  "sid" VARCHAR NOT NULL PRIMARY KEY,
  "sess" JSON NOT NULL,
  "expire" TIMESTAMP(6) NOT NULL
);
CREATE INDEX "admin_sessions_expire_idx" ON "admin_sessions" ("expire");
