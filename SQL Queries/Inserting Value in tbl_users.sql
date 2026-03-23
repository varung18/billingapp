INSERT INTO tbl_users(name, email, password, role, created_at
	,updated_at, user_id)
Values(
	'Wanderer',
    'Wanderer@genshin.com',
    '$2a$10$fUcCdViVTPBk/pnPysa2..kp7wInFHJasFts8fhPJIN25F4CAeEoi',
    'ROLE_ADMIN',
    current_timestamp(),
    current_timestamp(),
    uuid()
);