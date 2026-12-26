CREATE TABLE scores(day INTEGER NOT NULL, player TEXT NOT NULL, moves INTEGER NOT NULL, PRIMARY KEY(day,player));
--> statement-breakpoint
CREATE INDEX day_moves ON scores(day,moves,player);
