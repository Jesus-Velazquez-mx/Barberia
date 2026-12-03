-- ============================================================
-- Barbershop App — Mock Data
-- For local development / testing only. Run after init_database.sql
-- (on a fresh database — the shifts rows it seeds are reused here).
-- Client and staff names are drawn from Neon Genesis Evangelion.
-- ============================================================

-- Password for all users: 'password'


BEGIN;
-- ---------- managers ----------

INSERT INTO users (id, role, email, phone, password_hash, first_name, last_name, birth_date, gender) VALUES
    ('b27c93cf-2282-4b40-81ea-efb5f7bec219', 'manager', 'alejandra.manager@barbershop.test',   '5550000001', '$2b$10$YtXR954w3ctSLIHysqgg1ebETZPsH8ElQ2az5WKrPcpJnm0sGWPXq', 'Alejandra',  'Garcia Sandoval', '1976-10-01', 'female'), -- Password: 'Password123'
    ('ca85606b-6af7-4583-82e6-89bcb6a8d4c6', 'manager', 'kozo.fuyutsuki@nerv-barbershop.test', '5550000002', '$2b$10$Qsyyw2A9nY41jcwqGvOSL..ymmVpMw.IqpaFUEQkBZcXW.SNZIxoS', 'Kozo',       'Fuyutsuki', '1976-10-01', 'male'),
    ('63bc8b10-4ea0-4247-bf38-c527e5940368', 'manager', 'keel.lorenz@nerv-barbershop.test',    '5650000002', '$2b$10$Qsyyw2A9nY41jcwqGvOSL..ymmVpMw.IqpaFUEQkBZcXW.SNZIxoS', 'Keel',       'Lorenz', '1976-10-01', 'male');

INSERT INTO managers (user_id, title, deleted_at) VALUES
    ('b27c93cf-2282-4b40-81ea-efb5f7bec219', 'Regional Director', null),
    ('ca85606b-6af7-4583-82e6-89bcb6a8d4c6', 'Sub-Director', null),
    ('63bc8b10-4ea0-4247-bf38-c527e5940368', 'CEO', NOW());

-- ---------- shops ----------

INSERT INTO shops (id, name, street, postal_code, number, phone, manager_id, is_active) VALUES
    ('064e25fa-26c1-4ec8-9d49-78fc5f520519', 'NERV Barbershop - Tokyo-3',    'Central Dogma Ave', '10001', '0100', '5551000001', 'b27c93cf-2282-4b40-81ea-efb5f7bec219', true),
    ('96c3c0e1-b183-446f-9d2d-d3f3fc9f9361', 'NERV Barbershop - Matsushiro', 'Geofront Blvd',     '10002', '0200', '5551000002', 'ca85606b-6af7-4583-82e6-89bcb6a8d4c6', true),
    ('97b2b9f2-26c1-4ec8-9d49-d3f3fc9f9472', 'NERV-02 Barbershop - Nevada',  'Area 51',           '10003', '0300', '5551000003', 'b27c93cf-2282-4b40-81ea-efb5f7bec219', false);

-- ---------- barbers (standalone staff, no login) ----------

INSERT INTO barbers (id, first_name, last_name, email, phone, shop_id, shift_id, bio, is_accepting_bookings, birth_date, gender) VALUES
    ('60bdbfde-b471-4a48-a8dc-208a709793de', 'Shinji',  'Ikari',     'shinji.ikari@nerv-barbershop.test',   '5550000003', '064e25fa-26c1-4ec8-9d49-78fc5f520519', (SELECT id FROM shifts WHERE name = 'morning'),   'Precise fades, patient with first-timers.', true, '2004-11-30', 'male'),
    ('0d67c12d-3947-4ac2-8667-83410cfd5ce1', 'Kaworu',  'Nagisa',    'kaworu.nagisa@nerv-barbershop.test',  '5550000004', '064e25fa-26c1-4ec8-9d49-78fc5f520519', (SELECT id FROM shifts WHERE name = 'afternoon'), 'Specialist in clean, minimalist cuts.', true, '2004-11-30', 'male'),
    ('f06b06dd-132f-4b72-a124-b89fe9dd4a0c', 'Ryoji',   'Kaji',      'ryoji.kaji@nerv-barbershop.test',     '5550000005', '064e25fa-26c1-4ec8-9d49-78fc5f520519', (SELECT id FROM shifts WHERE name = 'morning'),   'Ten years of experience with hot towel shaves.', true, '2004-11-30', 'male'),
    ('cf28b56a-f463-4300-8743-e20979b0901e', 'Toji',    'Suzuhara',  'toji.suzuhara@nerv-barbershop.test',  '5550000006', '96c3c0e1-b183-446f-9d2d-d3f3fc9f9361', (SELECT id FROM shifts WHERE name = 'morning'),   'Great with kids and first haircuts.', true, '2004-11-30', 'male'),
    ('347e8a2f-973c-4fab-97a2-144616b2ede0', 'Kensuke', 'Aida',      'kensuke.aida@nerv-barbershop.test',   '5550000007', '96c3c0e1-b183-446f-9d2d-d3f3fc9f9361', (SELECT id FROM shifts WHERE name = 'afternoon'), 'Currently fully booked most weeks.', false, '2004-11-30', 'male');

-- ---------- receptionists ----------

INSERT INTO users (id, role, email, phone, password_hash, first_name, last_name, birth_date, gender) VALUES
    ('5204b553-fe01-4c42-a624-7d566e006147', 'receptionist', 'alejandra.recepcionista@barbershop.test', '5550000008', '$2b$10$YtXR954w3ctSLIHysqgg1ebETZPsH8ElQ2az5WKrPcpJnm0sGWPXq', 'Alejandra',  'Garcia Sandoval', '1994-05-02', 'female'), -- Password: 'Password123'
    ('01bd0371-7afc-4756-a7de-26bcb37a163e', 'receptionist', 'ritsuko.akagi@nerv-barbershop.test',      '5550000009', '$2b$10$Qsyyw2A9nY41jcwqGvOSL..ymmVpMw.IqpaFUEQkBZcXW.SNZIxoS', 'Ritsuko', 'Akagi', '1994-05-02', 'female');

INSERT INTO receptionists (user_id, shop_id, shift_id) VALUES
    ('5204b553-fe01-4c42-a624-7d566e006147', '064e25fa-26c1-4ec8-9d49-78fc5f520519', (SELECT id FROM shifts WHERE name = 'morning')),
    ('01bd0371-7afc-4756-a7de-26bcb37a163e', '96c3c0e1-b183-446f-9d2d-d3f3fc9f9361', (SELECT id FROM shifts WHERE name = 'afternoon'));

-- ---------- clients ----------

INSERT INTO users (id, role, email, phone, password_hash, first_name, last_name, birth_date, gender) VALUES
    ('9df92579-03de-47c4-aa1f-76658d361e2b', 'client', 'alejandra.cliente@barbershop.test',    '5550000010', '$2b$10$YtXR954w3ctSLIHysqgg1ebETZPsH8ElQ2az5WKrPcpJnm0sGWPXq', 'Alejandra',  'Garcia Sandoval', '2004-10-01', 'female'), -- Password: 'Password123'
    ('7a3be44f-9740-437b-86d2-c0a0463a0ea2', 'client', 'rei.ayanami@nerv-barbershop.test',    '5550000011',  '$2b$10$Qsyyw2A9nY41jcwqGvOSL..ymmVpMw.IqpaFUEQkBZcXW.SNZIxoS', 'Rei',    'Ayanami', '2004-10-01', 'female'),
    ('c8d0e26f-6adb-4d84-91ca-4d8fe6e7da97', 'client', 'mari.illustrious@nerv-barbershop.test','5550000012', '$2b$10$Qsyyw2A9nY41jcwqGvOSL..ymmVpMw.IqpaFUEQkBZcXW.SNZIxoS', 'Mari',   'Makinami Illustrious', '2004-10-01', 'female'),
    ('df0942b0-7ce1-4edd-8583-01483bcf4cf4', 'client', 'hikari.horaki@nerv-barbershop.test',  '5550000013',  '$2b$10$Qsyyw2A9nY41jcwqGvOSL..ymmVpMw.IqpaFUEQkBZcXW.SNZIxoS', 'Hikari', 'Horaki', '2004-10-01', 'female'),
    ('25cb4434-8409-4473-bfce-82ba2f9084c2', 'client', 'maya.ibuki@nerv-barbershop.test',     '5550000014',  '$2b$10$Qsyyw2A9nY41jcwqGvOSL..ymmVpMw.IqpaFUEQkBZcXW.SNZIxoS', 'Maya',   'Ibuki', '2004-10-01', 'female'),
    ('cc458df9-eea1-43ce-a33a-7bb4cefb7ef5', 'client', 'shigeru.aoba@nerv-barbershop.test',   '5550000015',  '$2b$10$Qsyyw2A9nY41jcwqGvOSL..ymmVpMw.IqpaFUEQkBZcXW.SNZIxoS', 'Shigeru','Aoba', '2004-10-01', 'female'),
    ('fb9cd491-e105-4e20-b7be-008b91290f9f', 'client', 'makoto.hyuga@nerv-barbershop.test',   '5550000016',  '$2b$10$Qsyyw2A9nY41jcwqGvOSL..ymmVpMw.IqpaFUEQkBZcXW.SNZIxoS', 'Makoto', 'Hyuga', '2004-10-01', 'female'),
    ('f2406620-80c1-44d4-a2f6-a102e74d87a9', 'client', 'yui.ikari@nerv-barbershop.test',      '5550000017',  '$2b$10$Qsyyw2A9nY41jcwqGvOSL..ymmVpMw.IqpaFUEQkBZcXW.SNZIxoS', 'Yui',    'Ikari', '2004-10-01', 'female'),
    ('a69aca94-e01a-436f-b54f-4ca8b068b2d0', 'client', 'naoko.akagi@nerv-barbershop.test',    '5550000018',  '$2b$10$Qsyyw2A9nY41jcwqGvOSL..ymmVpMw.IqpaFUEQkBZcXW.SNZIxoS', 'Naoko',  'Akagi', '2004-10-01', 'female'),
    ('76a1be5b-c058-4a10-929f-2b4aea92829a', 'client', 'sakura.suzuhara@nerv-barbershop.test','5550000019',  '$2b$10$Qsyyw2A9nY41jcwqGvOSL..ymmVpMw.IqpaFUEQkBZcXW.SNZIxoS', 'Sakura', 'Suzuhara', '2004-10-01', 'female');

INSERT INTO clients (user_id, facial_structure_type) VALUES
    ('9df92579-03de-47c4-aa1f-76658d361e2b', 'oval'),
    ('7a3be44f-9740-437b-86d2-c0a0463a0ea2', 'round'),
    ('c8d0e26f-6adb-4d84-91ca-4d8fe6e7da97', 'heart'),
    ('df0942b0-7ce1-4edd-8583-01483bcf4cf4', 'square'),
    ('25cb4434-8409-4473-bfce-82ba2f9084c2', 'oval'),
    ('cc458df9-eea1-43ce-a33a-7bb4cefb7ef5', 'diamond'),
    ('fb9cd491-e105-4e20-b7be-008b91290f9f', 'rectangle'),
    ('f2406620-80c1-44d4-a2f6-a102e74d87a9', 'oval'),
    ('a69aca94-e01a-436f-b54f-4ca8b068b2d0', NULL),
    ('76a1be5b-c058-4a10-929f-2b4aea92829a', 'triangle');

UPDATE clients
SET client_telegram_id = '1042727774'
WHERE user_id = '9df92579-03de-47c4-aa1f-76658d361e2b';

-- ---------- services catalog ----------

INSERT INTO services_categories (id, name, description) VALUES
    ('5750bab7-2364-4955-829c-44bcb11b3b1f', 'Cortes de cabello', 'Cortes clásicos y especializados.'),
    ('bae72ba4-252c-42f9-a854-87c85f37a185', 'Barba y afeitado', 'Servicios de arreglo de barba y afeitado.'),
    ('9d90d1c7-9eae-45e0-863e-90ecc30f4c20', 'Coloración',       'Servicios de coloración completa y parcial.'),
    ('fc2c1299-9731-498e-8332-f0add96ac5ad', 'Infantil',         'Servicios para menores de 12 años.');

INSERT INTO services (id, category_id, name, description, duration_minutes, price) VALUES
    ('208bea03-e5d3-490a-9f43-54a1ee0decca', '5750bab7-2364-4955-829c-44bcb11b3b1f', 'Corte clásico',                'Corte con tijera y máquina en los laterales.', 30, 150.00),
    ('208bea03-e5d3-490a-9f43-54a1ee0deccb', '5750bab7-2364-4955-829c-44bcb11b3b1f', 'Corte premium',                'Corte con tijera y máquina en los laterales.', 30, 300.00),
    ('ade5fab3-14a5-4455-8ccd-853439ca35fa', '5750bab7-2364-4955-829c-44bcb11b3b1f', 'Degradado a piel',             'Degradado de alto contraste con acabado a navaja.', 45, 200.00),
    ('d4d0d57a-01e0-48f8-83ef-1fc1fcd1aeb4', 'bae72ba4-252c-42f9-a854-87c85f37a185', 'Arreglo de barba',             'Perfilado y recorte de barba con acabado a navaja.', 20, 100.00),
    ('3d4c9ce3-31e5-4825-8fa4-cbfae2b7f341', 'bae72ba4-252c-42f9-a854-87c85f37a185', 'Afeitado con toalla caliente', 'Afeitado tradicional con navaja.', 30, 180.00),
    ('49dfa392-f57e-4632-9c03-f06a37d03aca', '9d90d1c7-9eae-45e0-863e-90ecc30f4c20', 'Coloración completa',          'Coloración de todo el cabello.', 90, 450.00),
    ('532342cc-94fb-4fdc-8dba-cee063e7554c', 'fc2c1299-9731-498e-8332-f0add96ac5ad', 'Corte infantil',               'Corte de cabello para menores de 12 años.', 25, 120.00),
    ('0c6b6d1e-8a5e-4f1b-a17d-2e9912c3a901', '5750bab7-2364-4955-829c-44bcb11b3b1f', 'Lavado y peinado',             'Lavado del cabello, peinado básico y producto de acabado.', 20, 100.00),
    ('13c8f49d-5e7d-4b20-9a64-e6cdd73ba802', '5750bab7-2364-4955-829c-44bcb11b3b1f', 'Corte y barba',                'Corte completo con recorte y perfilado de barba.', 50, 240.00),
    ('7adba0e3-7b14-4f62-b32c-81f1e2b96f03', '5750bab7-2364-4955-829c-44bcb11b3b1f', 'Repaso de contornos y nuca',   'Repaso del nacimiento del cabello, las patillas y la nuca.', 15, 80.00),
    ('1dfc2b70-4c3d-49e8-8d21-d5b1c0e9a604', 'bae72ba4-252c-42f9-a854-87c85f37a185', 'Arreglo de barba y bigote',    'Recorte y perfilado de barba y bigote.', 25, 140.00),
    ('b36c8c9a-c4b7-4f0e-b3b5-a5ce7e7a6105', 'bae72ba4-252c-42f9-a854-87c85f37a185', 'Diseño de barba',              'Diseño detallado de la línea de la barba y definición de contornos.', 30, 160.00),
    ('90fdf3e5-1c66-41b8-ac50-29ab62f1b706', '9d90d1c7-9eae-45e0-863e-90ecc30f4c20', 'Retoque de raíces',            'Aplicación de color para cubrir raíces y crecimiento nuevo.', 60, 300.00),
    ('cd62dc5e-7955-42fd-85bc-1ffb1d4e7207', '9d90d1c7-9eae-45e0-863e-90ecc30f4c20', 'Cobertura de canas',           'Coloración permanente localizada para cubrir canas.', 75, 380.00),
    ('e33e0dc8-0e2c-4e7d-a06e-d6fbca52a808', 'fc2c1299-9731-498e-8332-f0add96ac5ad', 'Lavado y corte infantil',      'Lavado suave y corte de cabello para menores de 12 años.', 30, 140.00);

-- ---------- supplies (per-shop inventory) ----------

INSERT INTO supplies_categories (id, name, description) VALUES
    ('547da365-0ebc-4f75-902b-8299a267a0a8', 'Herramientas',                      'Equipo reutilizable.'),
    ('cc194507-1902-4c5d-9eeb-157b0b7391b9', 'Productos para el cuidado capilar', 'Shampoos, acondicionadores y productos para peinar.'),
    ('8f0ab4c4-8238-4f52-aed3-b4657c5d7fcb', 'Desechables',                       'Consumibles de un solo uso.');

INSERT INTO supplies (id, shop_id, category_id, name, description, unit, sku) VALUES
    ('a078e949-e605-4034-a206-632e10fbab6d', '064e25fa-26c1-4ec8-9d49-78fc5f520519', '547da365-0ebc-4f75-902b-8299a267a0a8', 'Tijeras profesionales', 'Tijeras de corte de acero inoxidable.', 'unit',   'TS-SCI-001'),
    ('c7191516-5657-45a3-81d2-556a9212f072', '064e25fa-26c1-4ec8-9d49-78fc5f520519', '547da365-0ebc-4f75-902b-8299a267a0a8', 'Máquina cortapelo con peines guía', 'Máquina cortapelo inalámbrica con juego de peines guía.', 'unit',   'TS-CLP-001'),
    ('1abf3ceb-c5b5-4e37-8c68-24004ffec14a', '064e25fa-26c1-4ec8-9d49-78fc5f520519', 'cc194507-1902-4c5d-9eeb-157b0b7391b9', 'Shampoo NERV',          'Shampoo de marca propia.', 'bottle', 'TS-SHM-001'),
    ('a16cc485-dc8e-41ec-92b5-dee03b71c3f4', '064e25fa-26c1-4ec8-9d49-78fc5f520519', '8f0ab4c4-8238-4f52-aed3-b4657c5d7fcb', 'Hojas de navaja desechables', 'Hojas de navaja recta de un solo uso.', 'box',    'TS-RAZ-001'),
    ('3e27bdd3-2168-41f7-91d6-f9b8248ad5ba', '96c3c0e1-b183-446f-9d2d-d3f3fc9f9361', '547da365-0ebc-4f75-902b-8299a267a0a8', 'Tijeras profesionales', 'Tijeras de corte de acero inoxidable.', 'unit',   'MT-SCI-001'),
    ('358e5e20-35ac-4c2d-9167-760c44b8cc91', '96c3c0e1-b183-446f-9d2d-d3f3fc9f9361', '547da365-0ebc-4f75-902b-8299a267a0a8', 'Máquina cortapelo con peines guía', 'Máquina cortapelo inalámbrica con juego de peines guía.', 'unit',   'MT-CLP-001'),
    ('bfbfa605-434d-4c17-a1de-739902af5ecf', '96c3c0e1-b183-446f-9d2d-d3f3fc9f9361', 'cc194507-1902-4c5d-9eeb-157b0b7391b9', 'Shampoo NERV',          'Shampoo de marca propia.', 'bottle', 'MT-SHM-001'),
    ('409313f0-6dc9-4fca-8e0d-4c0230878bac', '96c3c0e1-b183-446f-9d2d-d3f3fc9f9361', '8f0ab4c4-8238-4f52-aed3-b4657c5d7fcb', 'Hojas de navaja desechables', 'Hojas de navaja recta de un solo uso.', 'box',    'MT-RAZ-001');

INSERT INTO supply_stock (supply_id, quantity_on_hand, reorder_threshold, unit_cost) VALUES
    ('a078e949-e605-4034-a206-632e10fbab6d', 8,  2, 12.50),
    ('c7191516-5657-45a3-81d2-556a9212f072', 5,  1, 45.00),
    ('1abf3ceb-c5b5-4e37-8c68-24004ffec14a', 10, 3, 6.00),
    ('a16cc485-dc8e-41ec-92b5-dee03b71c3f4', 6,  4, 8.00),
    ('3e27bdd3-2168-41f7-91d6-f9b8248ad5ba', 7,  2, 12.75),
    ('358e5e20-35ac-4c2d-9167-760c44b8cc91', 4,  1, 45.00),
    ('bfbfa605-434d-4c17-a1de-739902af5ecf', 9,  3, 6.00),
    ('409313f0-6dc9-4fca-8e0d-4c0230878bac', 3,  4, 8.00); -- below threshold: needs_reorder trigger will flag this row

-- ---------- haircut styles (AI recommendation knowledge base) ----------

INSERT INTO haircut_styles (id, name, description) VALUES
    ('4dd02f15-8665-4c28-ad3d-b789847c462f', 'Angel Wing Undercut',    'Corte undercut marcado, con la parte superior peinada hacia atrás.'),
    ('09fecd6b-d3c8-4453-8d01-1c9d833bbd37', 'EVA Pilot Crop',         'Corte corto y fácil de mantener, con laterales degradados.'),
    ('0b18355b-f649-4ee9-a2eb-7c379be103fc', 'Classic Ikari Side Part','Raya lateral clásica con un degradado limpio.'),
    ('829a128a-61f4-49e3-b2ae-1b4c88862750', 'Rei Bob',                'Corte bob recto, de líneas definidas y con flequillo parejo.'),
    ('df283b6c-dc95-41b1-9336-5bd32ceda854', 'Commander Slickback',    'Estilo peinado hacia atrás para un look formal.'),
    ('10000000-0000-4000-8000-000000000001', 'Textured Crop',          'Parte superior texturizada y entrecortada, con flequillo suavemente degradado.'),
    ('10000000-0000-4000-8000-000000000002', 'French Crop',            'Corte crop corto con flequillo recto y laterales degradados.'),
    ('10000000-0000-4000-8000-000000000003', 'Taper Fade',             'Degradado gradual que se integra limpiamente en los laterales.'),
    ('10000000-0000-4000-8000-000000000004', 'Low Fade',               'Degradado bajo alrededor de las orejas y la nuca.'),
    ('10000000-0000-4000-8000-000000000005', 'Mid Fade',               'Degradado equilibrado que comienza a la altura de las sienes.'),
    ('10000000-0000-4000-8000-000000000006', 'High Fade',              'Degradado marcado que comienza en la parte alta de los laterales.'),
    ('10000000-0000-4000-8000-000000000007', 'Skin Fade',              'Degradado que se difumina hasta llegar a la piel.'),
    ('10000000-0000-4000-8000-000000000008', 'Buzz Cut',               'Corte muy corto y uniforme que requiere poco peinado.'),
    ('10000000-0000-4000-8000-000000000009', 'Crew Cut',               'Corte corto y degradado, con un poco más de largo en la parte superior.'),
    ('10000000-0000-4000-8000-00000000000a', 'Ivy League',             'Corte corto clásico, con laterales prolijos y degradados.'),
    ('10000000-0000-4000-8000-00000000000b', 'Disconnected Undercut',  'Contraste marcado entre la parte superior larga y los laterales muy cortos.'),
    ('10000000-0000-4000-8000-00000000000c', 'Pompadour',              'Parte superior voluminosa peinada hacia arriba y hacia atrás.'),
    ('10000000-0000-4000-8000-00000000000d', 'Modern Pompadour',       'Pompadour texturizado con laterales degradados o en transición.'),
    ('10000000-0000-4000-8000-00000000000e', 'Quiff',                  'Mechón frontal levantado y peinado hacia adelante y arriba.'),
    ('10000000-0000-4000-8000-00000000000f', 'Comb Over',              'Parte superior más larga peinada hacia un lado sobre laterales degradados.'),
    ('10000000-0000-4000-8000-000000000010', 'Deep Side Part',         'Raya lateral definida y parte superior pulida y estructurada.'),
    ('10000000-0000-4000-8000-000000000011', 'Faux Hawk',              'Volumen al centro con laterales más cortos y estilizados.'),
    ('10000000-0000-4000-8000-000000000012', 'Spiky Hair',             'Parte superior corta peinada en picos definidos.'),
    ('10000000-0000-4000-8000-000000000013', 'Messy Fringe',           'Flequillo relajado hacia el frente, con textura y movimiento.'),
    ('10000000-0000-4000-8000-000000000014', 'Curtain Haircut',        'Cabello de largo medio, dividido naturalmente por el centro.'),
    ('10000000-0000-4000-8000-000000000015', 'Wavy Shag',              'Corte en capas y con textura que realza las ondas.'),
    ('10000000-0000-4000-8000-000000000016', 'Modern Mullet',          'Coronilla y laterales más cortos, con la parte posterior larga.'),
    ('10000000-0000-4000-8000-000000000017', 'Mohawk',                 'Franja estrecha de cabello levantado, con los laterales muy cortos.'),
    ('10000000-0000-4000-8000-000000000018', 'Tapered Afro',           'Afro natural y redondeado, con laterales degradados.'),
    ('10000000-0000-4000-8000-000000000019', 'Temple Fade',            'Degradado limpio concentrado alrededor de las sienes.'),
    ('10000000-0000-4000-8000-00000000001a', 'Caesar Cut',             'Flequillo corto y recto, con un largo uniforme.'),
    ('10000000-0000-4000-8000-00000000001b', 'High Top Fade',          'Volumen en la parte superior y laterales con degradado marcado.'),
    ('10000000-0000-4000-8000-00000000001c', 'Burst Fade',             'Degradado redondeado que sigue la curva alrededor de las orejas.'),
    ('10000000-0000-4000-8000-00000000001d', 'Braids',                 'Peinado protector con trenzas en distintos patrones.'),
    ('10000000-0000-4000-8000-00000000001e', 'Cornrows',               'Trenzas pegadas al cuero cabelludo en líneas rectas o curvas.'),
    ('10000000-0000-4000-8000-00000000001f', 'Dreadlocks',             'Rastas naturales o mantenidas.'),
    ('10000000-0000-4000-8000-000000000020', 'Bantu Knots',            'Pequeños moños enrollados distribuidos por toda la cabeza.'),
    ('10000000-0000-4000-8000-000000000021', 'Wolf Cut',               'Corte muy capeado con volumen y forma despeinada.'),
    ('10000000-0000-4000-8000-000000000022', 'Classic Taper',          'Corte clásico con un degradado gradual y prolijo.'),
    ('10000000-0000-4000-8000-000000000023', 'Slicked Back Crop',      'Corte crop texturizado, peinado suavemente hacia atrás.'),
    ('10000000-0000-4000-8000-000000000024', 'Kim Jong Un',            'Corte clásico para líderes atractivos.');

INSERT INTO haircut_style_facial_structures (haircut_style_id, facial_structure_type) VALUES
    ('4dd02f15-8665-4c28-ad3d-b789847c462f', 'oval'),
    ('4dd02f15-8665-4c28-ad3d-b789847c462f', 'square'),
    ('09fecd6b-d3c8-4453-8d01-1c9d833bbd37', 'round'),
    ('09fecd6b-d3c8-4453-8d01-1c9d833bbd37', 'diamond'),
    ('0b18355b-f649-4ee9-a2eb-7c379be103fc', 'oval'),
    ('0b18355b-f649-4ee9-a2eb-7c379be103fc', 'rectangle'),
    ('829a128a-61f4-49e3-b2ae-1b4c88862750', 'round'),
    ('829a128a-61f4-49e3-b2ae-1b4c88862750', 'heart'),
    ('df283b6c-dc95-41b1-9336-5bd32ceda854', 'triangle'),
    ('df283b6c-dc95-41b1-9336-5bd32ceda854', 'square'),
    ('10000000-0000-4000-8000-000000000001', 'oval'), ('10000000-0000-4000-8000-000000000001', 'diamond'),
    ('10000000-0000-4000-8000-000000000002', 'oval'), ('10000000-0000-4000-8000-000000000002', 'heart'),
    ('10000000-0000-4000-8000-000000000003', 'oval'), ('10000000-0000-4000-8000-000000000003', 'rectangle'),
    ('10000000-0000-4000-8000-000000000004', 'round'), ('10000000-0000-4000-8000-000000000004', 'oval'),
    ('10000000-0000-4000-8000-000000000005', 'square'), ('10000000-0000-4000-8000-000000000005', 'oval'),
    ('10000000-0000-4000-8000-000000000006', 'diamond'), ('10000000-0000-4000-8000-000000000006', 'triangle'),
    ('10000000-0000-4000-8000-000000000007', 'oval'), ('10000000-0000-4000-8000-000000000007', 'square'),
    ('10000000-0000-4000-8000-000000000008', 'oval'), ('10000000-0000-4000-8000-000000000008', 'heart'),
    ('10000000-0000-4000-8000-000000000009', 'diamond'), ('10000000-0000-4000-8000-000000000009', 'rectangle'),
    ('10000000-0000-4000-8000-00000000000a', 'oval'), ('10000000-0000-4000-8000-00000000000a', 'triangle'),
    ('10000000-0000-4000-8000-00000000000b', 'square'), ('10000000-0000-4000-8000-00000000000b', 'rectangle'),
    ('10000000-0000-4000-8000-00000000000c', 'triangle'), ('10000000-0000-4000-8000-00000000000c', 'oval'),
    ('10000000-0000-4000-8000-00000000000d', 'oval'), ('10000000-0000-4000-8000-00000000000d', 'diamond'),
    ('10000000-0000-4000-8000-00000000000e', 'oval'), ('10000000-0000-4000-8000-00000000000e', 'square'),
    ('10000000-0000-4000-8000-00000000000f', 'rectangle'), ('10000000-0000-4000-8000-00000000000f', 'oval'),
    ('10000000-0000-4000-8000-000000000010', 'oval'), ('10000000-0000-4000-8000-000000000010', 'square'),
    ('10000000-0000-4000-8000-000000000011', 'diamond'), ('10000000-0000-4000-8000-000000000011', 'oval'),
    ('10000000-0000-4000-8000-000000000012', 'heart'), ('10000000-0000-4000-8000-000000000012', 'oval'),
    ('10000000-0000-4000-8000-000000000013', 'round'), ('10000000-0000-4000-8000-000000000013', 'heart'),
    ('10000000-0000-4000-8000-000000000014', 'oval'), ('10000000-0000-4000-8000-000000000014', 'heart'),
    ('10000000-0000-4000-8000-000000000015', 'round'), ('10000000-0000-4000-8000-000000000015', 'oval'),
    ('10000000-0000-4000-8000-000000000016', 'oval'), ('10000000-0000-4000-8000-000000000016', 'diamond'),
    ('10000000-0000-4000-8000-000000000017', 'oval'), ('10000000-0000-4000-8000-000000000017', 'square'),
    ('10000000-0000-4000-8000-000000000018', 'round'), ('10000000-0000-4000-8000-000000000018', 'diamond'),
    ('10000000-0000-4000-8000-000000000019', 'oval'), ('10000000-0000-4000-8000-000000000019', 'heart'),
    ('10000000-0000-4000-8000-00000000001a', 'square'), ('10000000-0000-4000-8000-00000000001a', 'round'),
    ('10000000-0000-4000-8000-00000000001b', 'oval'), ('10000000-0000-4000-8000-00000000001b', 'diamond'),
    ('10000000-0000-4000-8000-00000000001c', 'oval'), ('10000000-0000-4000-8000-00000000001c', 'round'),
    ('10000000-0000-4000-8000-00000000001d', 'oval'), ('10000000-0000-4000-8000-00000000001d', 'square'),
    ('10000000-0000-4000-8000-00000000001e', 'diamond'), ('10000000-0000-4000-8000-00000000001e', 'oval'),
    ('10000000-0000-4000-8000-00000000001f', 'oval'), ('10000000-0000-4000-8000-00000000001f', 'rectangle'),
    ('10000000-0000-4000-8000-000000000020', 'round'), ('10000000-0000-4000-8000-000000000020', 'heart'),
    ('10000000-0000-4000-8000-000000000021', 'oval'), ('10000000-0000-4000-8000-000000000021', 'triangle'),
    ('10000000-0000-4000-8000-000000000022', 'square'), ('10000000-0000-4000-8000-000000000022', 'oval'),
    ('10000000-0000-4000-8000-000000000023', 'oval'), ('10000000-0000-4000-8000-000000000023', 'rectangle'),
    ('10000000-0000-4000-8000-000000000024', 'oval'), ('10000000-0000-4000-8000-000000000024', 'rectangle'),
    ('10000000-0000-4000-8000-000000000024', 'square'), ('10000000-0000-4000-8000-000000000024', 'round'),
    ('10000000-0000-4000-8000-000000000024', 'triangle'), ('10000000-0000-4000-8000-000000000024', 'diamond'),
    ('10000000-0000-4000-8000-000000000024', 'heart');

-- ---------- appointments ----------

-- Rei (A2) redeems a reward, so she must already hold the 6 completed appointments the
-- reward guard (trg_appointments_check_reward_insert) requires before her reward appointment
-- is inserted; completing A2 then subtracts 6 from her counter through the loyalty trigger.
UPDATE clients
SET completed_services_count = 6
WHERE user_id = '7a3be44f-9740-437b-86d2-c0a0463a0ea2';

INSERT INTO appointments (
    id, shop_id, client_id, is_registered_client, guest_client_name, barber_id,
    is_walk_in, status, scheduled_start, scheduled_end,
    checked_in_at, completed_at, cancelled_at, cancellation_reason,
    notes, is_reward_redemption
) VALUES
    -- A1: completed, Classic Haircut + Beard Trim (7 days ago, 10:00-10:50)
    ('0d6f42e6-eecc-4fd9-a372-80498da48af7', '064e25fa-26c1-4ec8-9d49-78fc5f520519',
     '9df92579-03de-47c4-aa1f-76658d361e2b', true, NULL, '60bdbfde-b471-4a48-a8dc-208a709793de',
     false, 'completed',
     date_trunc('day', now() - interval '7 days') + interval '10 hours', date_trunc('day', now() - interval '7 days') + interval '10 hours 50 minutes',
     NULL, date_trunc('day', now() - interval '7 days') + interval '10 hours 50 minutes', NULL, NULL,
     NULL, false),
    -- A2: completed, reward redemption (free Skin Fade, 5 days ago, 14:00-14:45)
    ('20340241-ed64-4b80-88e0-2d7d008e324e', '064e25fa-26c1-4ec8-9d49-78fc5f520519',
     '7a3be44f-9740-437b-86d2-c0a0463a0ea2', true, NULL, '0d67c12d-3947-4ac2-8667-83410cfd5ce1',
     false, 'completed',
     date_trunc('day', now() - interval '5 days') + interval '14 hours', date_trunc('day', now() - interval '5 days') + interval '14 hours 45 minutes',
     NULL, date_trunc('day', now() - interval '5 days') + interval '14 hours 45 minutes', NULL, NULL,
     'Redeemed loyalty reward.', true),
    -- A3: scheduled, upcoming (tomorrow, 11:00-11:30)
    ('d6fb73f4-c624-4a8c-aa8d-7e1a4f80c488', '064e25fa-26c1-4ec8-9d49-78fc5f520519',
     'c8d0e26f-6adb-4d84-91ca-4d8fe6e7da97', true, NULL, 'f06b06dd-132f-4b72-a124-b89fe9dd4a0c',
     false, 'scheduled',
     date_trunc('day', now() + interval '1 day') + interval '11 hours', date_trunc('day', now() + interval '1 day') + interval '11 hours 30 minutes',
     NULL, NULL, NULL, NULL,
     NULL, false),
    -- A4: checked in, in progress today
    ('a2497faa-c04e-49b1-8320-6c03297af2a4', '064e25fa-26c1-4ec8-9d49-78fc5f520519',
     'df0942b0-7ce1-4edd-8583-01483bcf4cf4', true, NULL, '60bdbfde-b471-4a48-a8dc-208a709793de',
     false, 'checked_in',
     now() - interval '10 minutes', now() + interval '20 minutes',
     now() - interval '5 minutes', NULL, NULL, NULL,
     NULL, false),
    -- A5: cancelled (3 days ago, 09:00-09:45)
    ('d1bbd7c1-75fc-4895-8855-157b81ce6619', '96c3c0e1-b183-446f-9d2d-d3f3fc9f9361',
     '25cb4434-8409-4473-bfce-82ba2f9084c2', true, NULL, 'cf28b56a-f463-4300-8743-e20979b0901e',
     false, 'cancelled',
     date_trunc('day', now() - interval '3 days') + interval '9 hours', date_trunc('day', now() - interval '3 days') + interval '9 hours 45 minutes',
     NULL, NULL, now() - interval '4 days', 'Client rescheduled for a different day.',
     NULL, false),
    -- A6: no-show (2 days ago, 15:00-15:30)
    ('b3b710e6-bc10-4911-a573-1f6a361ee879', '96c3c0e1-b183-446f-9d2d-d3f3fc9f9361',
     'cc458df9-eea1-43ce-a33a-7bb4cefb7ef5', true, NULL, '347e8a2f-973c-4fab-97a2-144616b2ede0',
     false, 'no_show',
     date_trunc('day', now() - interval '2 days') + interval '15 hours', date_trunc('day', now() - interval '2 days') + interval '15 hours 30 minutes',
     NULL, NULL, NULL, NULL,
     NULL, false),
    -- A7: walk-in guest, completed (1 day ago, 16:00-16:20)
    ('0a1367bf-e1ef-46c7-9bce-c474fa3aa77a', '96c3c0e1-b183-446f-9d2d-d3f3fc9f9361',
     NULL, false, 'Pen Pen', 'cf28b56a-f463-4300-8743-e20979b0901e',
     true, 'completed',
     date_trunc('day', now() - interval '1 day') + interval '16 hours', date_trunc('day', now() - interval '1 day') + interval '16 hours 20 minutes',
     date_trunc('day', now() - interval '1 day') + interval '16 hours', date_trunc('day', now() - interval '1 day') + interval '16 hours 20 minutes', NULL, NULL,
     'Walk-in, no account.', false),
    -- A8: scheduled, kids haircut (in 3 days, 13:00-13:25)
    ('044f613f-5e29-4f1d-94a1-56ea545ff529', '96c3c0e1-b183-446f-9d2d-d3f3fc9f9361',
     '76a1be5b-c058-4a10-929f-2b4aea92829a', true, NULL, '347e8a2f-973c-4fab-97a2-144616b2ede0',
     false, 'scheduled',
     date_trunc('day', now() + interval '3 days') + interval '13 hours', date_trunc('day', now() + interval '3 days') + interval '13 hours 25 minutes',
     NULL, NULL, NULL, NULL,
     NULL, false),
    -- A9: completed, earlier visit, builds loyalty history (14 days ago, 10:00-10:45)
    ('5c088974-46e9-4077-955a-6b66e8e10c8a', '064e25fa-26c1-4ec8-9d49-78fc5f520519',
     '9df92579-03de-47c4-aa1f-76658d361e2b', true, NULL, '0d67c12d-3947-4ac2-8667-83410cfd5ce1',
     false, 'completed',
     date_trunc('day', now() - interval '14 days') + interval '10 hours', date_trunc('day', now() - interval '14 days') + interval '10 hours 45 minutes',
     NULL, date_trunc('day', now() - interval '14 days') + interval '10 hours 45 minutes', NULL, NULL,
     NULL, false),
     -- A10: cancelled in advance at Tokyo-3 (6 days ago, 13:00-13:45)
     ('7f9d8e6a-6c4b-4d1a-9f2e-8b7c6a5d4e3f', '064e25fa-26c1-4ec8-9d49-78fc5f520519',
     'c8d0e26f-6adb-4d84-91ca-4d8fe6e7da97', true, NULL, 'f06b06dd-132f-4b72-a124-b89fe9dd4a0c',
     false, 'cancelled',
     date_trunc('day', now() - interval '6 days') + interval '13 hours', date_trunc('day', now() - interval '6 days') + interval '13 hours 45 minutes',
     NULL, NULL, now() - interval '8 days', 'Client cancelled due to illness.',
     NULL, false),
     -- A11: no-show at Tokyo-3 (4 days ago, 09:30-10:00)
     ('8a6e5d4c-3b2f-4a1e-9d8c-7b6a5f4e3d2c', '064e25fa-26c1-4ec8-9d49-78fc5f520519',
     '25cb4434-8409-4473-bfce-82ba2f9084c2', true, NULL, '60bdbfde-b471-4a48-a8dc-208a709793de',
     false, 'no_show',
     date_trunc('day', now() - interval '4 days') + interval '9 hours 30 minutes', date_trunc('day', now() - interval '4 days') + interval '10 hours',
     NULL, NULL, NULL, NULL,
     'Client did not arrive and could not be reached.', false);

INSERT INTO appointments (
    id, shop_id, client_id, is_registered_client, guest_client_name, barber_id,
    is_walk_in, status, original_scheduled_start, rescheduled_at, scheduled_start, scheduled_end,
    checked_in_at, completed_at, cancelled_at, cancellation_reason,
    notes, is_reward_redemption
) VALUES
     -- A12: rescheduled Tokyo-3 booking (in 5 days, 15:00-15:45)
     ('9b7c6d5e-4f3a-4b2c-8d1e-6f5a4b3c2d1e', '064e25fa-26c1-4ec8-9d49-78fc5f520519',
     '7a3be44f-9740-437b-86d2-c0a0463a0ea2', true, NULL, '0d67c12d-3947-4ac2-8667-83410cfd5ce1',
     false, 'rescheduled',
     date_trunc('day', now() + interval '2 days') + interval '12 hours',
     now() - interval '1 day',
     date_trunc('day', now() + interval '5 days') + interval '15 hours', 
     date_trunc('day', now() + interval '5 days') + interval '15 hours 45 minutes',
     NULL, NULL, NULL, NULL,
     'Rescheduled from the original morning appointment at the client''s request.', false);

INSERT INTO appointments (
    id, shop_id, client_id, is_registered_client, guest_client_name, barber_id,
    is_walk_in, status, rescheduled_at, scheduled_start, scheduled_end,
    checked_in_at, completed_at, cancelled_at, cancellation_reason,
    notes, is_reward_redemption
) VALUES
    -- A13: scheduled, entra en ventana reminder_24h (en 24 horas exactas)
    ('b1c2d3e4-1234-4a5b-8c9d-0e1f2a3b4c12', '064e25fa-26c1-4ec8-9d49-78fc5f520519',
     '9df92579-03de-47c4-aa1f-76658d361e2b', true, NULL, '60bdbfde-b471-4a48-a8dc-208a709793de',
     false, 'scheduled', NULL,
     now() + interval '24 hours', now() + interval '25 hours 5 minutes',
     NULL, NULL, NULL, NULL,
     'Mock 24h reminder test (scheduled).', false),

    -- A14: scheduled, entra en ventana reminder_4h (en 4 horas exactas)
    ('b1c2d3e4-1234-4a5b-8c9d-0e1f2a3b4c13', '064e25fa-26c1-4ec8-9d49-78fc5f520519',
     '9df92579-03de-47c4-aa1f-76658d361e2b', true, NULL, '0d67c12d-3947-4ac2-8667-83410cfd5ce1',
     false, 'scheduled', NULL,
     now() + interval '4 hours', now() + interval '4 hours 30 minutes',
     NULL, NULL, NULL, NULL,
     'Mock 4h reminder test (scheduled).', false),

    -- A15: rescheduled, entra en ventana reminder_24h (en 23h 50m)
    ('b1c2d3e4-1234-4a5b-8c9d-0e1f2a3b4c14', '96c3c0e1-b183-446f-9d2d-d3f3fc9f9361',
     '9df92579-03de-47c4-aa1f-76658d361e2b', true, NULL, 'cf28b56a-f463-4300-8743-e20979b0901e',
     false, 'rescheduled', now(),
     now() + interval '23 hours 50 minutes', now() + interval '24 hours 35 minutes',
     NULL, NULL, NULL, NULL,
     'Mock 24h reminder test (rescheduled).', false),

    -- A16: rescheduled, entra en ventana reminder_4h (en 3h 50m)
    ('b1c2d3e4-1234-4a5b-8c9d-0e1f2a3b4c15', '96c3c0e1-b183-446f-9d2d-d3f3fc9f9361',
     '9df92579-03de-47c4-aa1f-76658d361e2b', true, NULL, '347e8a2f-973c-4fab-97a2-144616b2ede0',
     false, 'rescheduled', now(),
     now() + interval '3 hours 50 minutes', now() + interval '4 hours 50 minutes',
     NULL, NULL, NULL, NULL,
     'Mock 4h reminder test (rescheduled).', false);

-- ---------- appointment_services ----------

INSERT INTO appointment_services (appointment_id, service_id, price_at_booking, duration_minutes_at_booking) VALUES
    ('0d6f42e6-eecc-4fd9-a372-80498da48af7', '208bea03-e5d3-490a-9f43-54a1ee0decca', 150.00, 30), -- A1: Classic Haircut
    ('0d6f42e6-eecc-4fd9-a372-80498da48af7', 'd4d0d57a-01e0-48f8-83ef-1fc1fcd1aeb4', 100.00, 20), -- A1: Beard Trim
    ('20340241-ed64-4b80-88e0-2d7d008e324e', 'ade5fab3-14a5-4455-8ccd-853439ca35fa',  0.00, 45), -- A2: Skin Fade (free, reward)
    ('d6fb73f4-c624-4a8c-aa8d-7e1a4f80c488', '3d4c9ce3-31e5-4825-8fa4-cbfae2b7f341', 180.00, 30), -- A3: Hot Towel Shave
    ('a2497faa-c04e-49b1-8320-6c03297af2a4', '208bea03-e5d3-490a-9f43-54a1ee0decca', 150.00, 30), -- A4: Classic Haircut
    ('d1bbd7c1-75fc-4895-8855-157b81ce6619', 'ade5fab3-14a5-4455-8ccd-853439ca35fa', 200.00, 45), -- A5: Skin Fade
    ('b3b710e6-bc10-4911-a573-1f6a361ee879', '208bea03-e5d3-490a-9f43-54a1ee0decca', 150.00, 30), -- A6: Classic Haircut
    ('0a1367bf-e1ef-46c7-9bce-c474fa3aa77a', 'd4d0d57a-01e0-48f8-83ef-1fc1fcd1aeb4', 100.00, 20), -- A7: Beard Trim
    ('044f613f-5e29-4f1d-94a1-56ea545ff529', '532342cc-94fb-4fdc-8dba-cee063e7554c', 120.00, 25), -- A8: Kids Haircut
    ('5c088974-46e9-4077-955a-6b66e8e10c8a', 'ade5fab3-14a5-4455-8ccd-853439ca35fa', 200.00, 45), -- A9: Skin Fade
    ('7f9d8e6a-6c4b-4d1a-9f2e-8b7c6a5d4e3f', '3d4c9ce3-31e5-4825-8fa4-cbfae2b7f341', 180.00, 30), -- A10: Hot Towel Shave
    ('8a6e5d4c-3b2f-4a1e-9d8c-7b6a5f4e3d2c', '208bea03-e5d3-490a-9f43-54a1ee0decca', 150.00, 30), -- A11: Classic Haircut
    ('9b7c6d5e-4f3a-4b2c-8d1e-6f5a4b3c2d1e', 'ade5fab3-14a5-4455-8ccd-853439ca35fa', 200.00, 45), -- A12: Skin Fade
    ('b1c2d3e4-1234-4a5b-8c9d-0e1f2a3b4c12', 'ade5fab3-14a5-4455-8ccd-853439ca35fa', 200.00, 45), -- A13: Skin Fade (24h reminder mock)
    ('b1c2d3e4-1234-4a5b-8c9d-0e1f2a3b4c12', 'd4d0d57a-01e0-48f8-83ef-1fc1fcd1aeb4', 100.00, 20), -- A13: Beard Trim
    ('b1c2d3e4-1234-4a5b-8c9d-0e1f2a3b4c13', '208bea03-e5d3-490a-9f43-54a1ee0decca', 150.00, 30), -- A14: Classic Haircut (4h reminder mock)
    ('b1c2d3e4-1234-4a5b-8c9d-0e1f2a3b4c14', 'ade5fab3-14a5-4455-8ccd-853439ca35fa', 200.00, 45), -- A15: Skin Fade (24h reminder mock, rescheduled)
    ('b1c2d3e4-1234-4a5b-8c9d-0e1f2a3b4c15', '3d4c9ce3-31e5-4825-8fa4-cbfae2b7f341', 180.00, 30), -- A16: Hot Towel Shave (4h reminder mock, rescheduled)
    ('b1c2d3e4-1234-4a5b-8c9d-0e1f2a3b4c15', '208bea03-e5d3-490a-9f43-54a1ee0decca', 150.00, 30); -- A16: Classic Haircut

-- ---------- AI recommendation history ----------

INSERT INTO recommendation_history (id, client_id, suggestion_text, confidence, reasoning, error_message, requested_at, completed_at) VALUES
    ('b1a5c0de-0001-4000-8000-000000000001', '9df92579-03de-47c4-aa1f-76658d361e2b',
     'Based on your oval face shape, the Classic Ikari Side Part would suit you well.', 92.50,
     'Oval faces balance well with a clean side part, and it fits the formal look requested.', NULL,
     now() - interval '10 days', now() - interval '10 days' + interval '2 minutes'),
    ('b1a5c0de-0001-4000-8000-000000000002', '7a3be44f-9740-437b-86d2-c0a0463a0ea2',
     'Your round facial structure pairs well with a longer top and tapered sides — try the EVA Pilot Crop or the Taper Fade.', 88.00,
     'Tapered sides add length to a round face, and both cuts are low-maintenance as requested.', NULL,
     now() - interval '9 days', now() - interval '9 days' + interval '1 minute'),
    ('b1a5c0de-0001-4000-8000-000000000003', '9df92579-03de-47c4-aa1f-76658d361e2b',
     NULL, NULL,
     'None of the available haircuts keep the requested length while matching the client''s facial structure.', NULL,
     now() - interval '7 days', now() - interval '7 days' + interval '1 minute'),
    ('b1a5c0de-0001-4000-8000-000000000004', 'c8d0e26f-6adb-4d84-91ca-4d8fe6e7da97',
     NULL, NULL, NULL, 'Face not detected in the uploaded photo. Please try again with a clearer, front-facing image.',
     now() - interval '6 days', now() - interval '6 days' + interval '30 seconds');

INSERT INTO recommendation_history_haircut_styles (recommendation_history_id, haircut_style_id, position) VALUES
    ('b1a5c0de-0001-4000-8000-000000000001', '0b18355b-f649-4ee9-a2eb-7c379be103fc', 0), -- Classic Ikari Side Part
    ('b1a5c0de-0001-4000-8000-000000000002', '09fecd6b-d3c8-4453-8d01-1c9d833bbd37', 0), -- EVA Pilot Crop
    ('b1a5c0de-0001-4000-8000-000000000002', '10000000-0000-4000-8000-000000000003', 1); -- Taper Fade

-- ---------- notifications ----------

INSERT INTO notifications_log (appointment_id, client_id, status, trigger_type, scheduled_for, sent_at, failure_reason) VALUES
    ('0d6f42e6-eecc-4fd9-a372-80498da48af7', '9df92579-03de-47c4-aa1f-76658d361e2b', 'sent',   'reminder_24h', now() - interval '8 days', now() - interval '8 days', NULL),
    ('20340241-ed64-4b80-88e0-2d7d008e324e', '7a3be44f-9740-437b-86d2-c0a0463a0ea2', 'sent',   'reminder_24h', now() - interval '6 days', now() - interval '6 days', NULL),
    ('d6fb73f4-c624-4a8c-aa8d-7e1a4f80c488', 'c8d0e26f-6adb-4d84-91ca-4d8fe6e7da97', 'pending','reminder_24h', now() + interval '1 hour', NULL, NULL),
    ('044f613f-5e29-4f1d-94a1-56ea545ff529', '76a1be5b-c058-4a10-929f-2b4aea92829a', 'pending','reminder_24h', now() + interval '2 days', NULL, NULL),
    ('5c088974-46e9-4077-955a-6b66e8e10c8a', '9df92579-03de-47c4-aa1f-76658d361e2b', 'failed', 'reminder_2h',  now() - interval '14 days' - interval '2 hours', NULL, 'Invalid phone number format returned by provider.');

-- ---------- supply movements ----------

INSERT INTO supply_movements (supply_id, movement_type, quantity, unit_cost, reason, performed_by) VALUES
    ('a078e949-e605-4034-a206-632e10fbab6d', 'in',  8,  12.50, 'Initial stock',      'b27c93cf-2282-4b40-81ea-efb5f7bec219'),
    ('1abf3ceb-c5b5-4e37-8c68-24004ffec14a', 'out', 2,  NULL,  'Used in service',    '5204b553-fe01-4c42-a624-7d566e006147'),
    ('3e27bdd3-2168-41f7-91d6-f9b8248ad5ba', 'in',  7,  12.75, 'Initial stock',      'ca85606b-6af7-4583-82e6-89bcb6a8d4c6'),
    ('409313f0-6dc9-4fca-8e0d-4c0230878bac', 'out', 10, NULL,  'Used in service',    '01bd0371-7afc-4756-a7de-26bcb37a163e');

COMMIT;
