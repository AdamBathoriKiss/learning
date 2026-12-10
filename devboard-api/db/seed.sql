INSERT INTO users (name, email) VALUES
('Ádám', 'adam@gmail.hu'),
('Bea', 'bea@gmail.hu');

INSERT INTO tickets (title, description, responsible, responsible_id, status, priority, updated_at, github_issue_number) VALUES
('Első todo feladat', 'Hosszú leírás a todo feladathoz.', 'adam@gmail.hu', 1, 'todo', 'low', '2026-10-08', 1),
('Második todo feladat', 'Hosszú leírás a második todo feladathoz.', 'bea@gmail.hu', 2, 'todo', 'low', '2026-10-08', 2),
('Első inprogress feladat', 'Hosszú leírás az inprogress feladathoz.', 'adam@gmail.hu', 1, 'in_progress', 'high', '2026-10-09', 3),
('Első closed feladat', 'Hosszú leírás a closed feladathoz.', 'bea@gmail.hu', 2, 'closed', 'low', '2026-10-09', NULL),
('Második inprogress feladat', 'Hosszú leírás a második inprogress feladathoz.', 'adam@gmail.hu', 1, 'in_progress', 'medium', '2026-10-10', 4),
('Második closed feladat', 'Hosszú leírás a második closed feladathoz.', 'adam@gmail.hu', 1, 'closed', 'high', '2026-10-11', 5);