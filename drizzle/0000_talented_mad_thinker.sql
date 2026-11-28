CREATE TABLE `enquiries` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`collection` text NOT NULL,
	`name` text,
	`occasion_date` text,
	`budget_inr` integer,
	`personal_note` text,
	`collection_updates` integer DEFAULT false NOT NULL,
	`created_at` text NOT NULL
);
