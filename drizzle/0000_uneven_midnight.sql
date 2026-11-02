CREATE TABLE `inquiries` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`phone` text,
	`pet` text NOT NULL,
	`service` text NOT NULL,
	`start` text,
	`end` text,
	`message` text NOT NULL,
	`created` integer NOT NULL
);
