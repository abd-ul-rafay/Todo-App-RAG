ALTER TABLE "todos" ALTER COLUMN "id" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "todos" ALTER COLUMN "description" SET DATA TYPE varchar(200);