// ============================================================
// ROAMING PERFORMANCE — DATA MTD
// Cara update: ganti / tambah baris di bawah (sebelum tanda `;). Pisahkan kolom dengan TAB
// (copy-paste langsung dari Excel otomatis jadi TAB). Urutan kolom harus sama dengan header.
// Dashboard otomatis memakai tanggal terbaru di DATA_MTD, dan membandingkannya
// dengan tanggal yang sama tahun lalu (mis. 2026-11-05 vs 2025-11-05).
//
// DATA_DAILY   — revenue harian, Bn IDR: rev_total, rev_pack, rev_payu.
// DATA_MTD     — angka kumulatif MTD per tanggal. Isi 2 baris per update:
//                tanggal ini & tanggal yang sama tahun lalu.
//                rev_*    : revenue per brand (Halo, SIMPATI, byU), Bn IDR
//                           (Revenue Total/Pack/PAYU dihitung otomatis)
//                user_*   : Roaming User, ribu (k)    arpu_* : ARPU, k IDR
//                ticket_* : Pack Ticket Size, k IDR (Halo, SIMPATI, byU)
//                traveler, active_roamer, active_package : ribu (k)
//                (Active Rate & Package Rate dihitung otomatis)
// DATA_MTD_REV — revenue kumulatif MTD per Channel & Country, Bn IDR.
// ============================================================
const DATA_DAILY = `
date	rev_total	rev_pack	rev_payu
2025-12-01	3.52	2.93	0.59
2025-12-02	3.37	2.75	0.61
2025-12-03	3.50	2.85	0.65
2025-12-04	3.50	2.86	0.64
2025-12-05	3.35	2.74	0.61
2025-12-06	3.44	2.85	0.59
2025-12-07	3.34	2.77	0.57
2025-12-08	3.59	2.98	0.61
2025-12-09	3.42	2.88	0.53
2025-12-10	3.57	3.04	0.53
2025-12-11	3.70	3.16	0.54
2025-12-12	3.43	2.90	0.53
2025-12-13	3.84	3.30	0.54
2025-12-14	3.91	3.40	0.52
2025-12-15	4.13	3.55	0.59
2025-12-16	4.06	3.47	0.60
2025-12-17	4.21	3.60	0.61
2025-12-18	4.31	3.67	0.65
2025-12-19	4.31	3.66	0.65
2025-12-20	4.91	4.27	0.64
2025-12-21	4.89	4.23	0.66
2025-12-22	5.34	4.58	0.76
2025-12-23	5.42	4.64	0.78
2025-12-24	5.76	4.94	0.82
2025-12-25	5.86	5.05	0.81
2025-12-26	5.76	4.83	0.93
2025-12-27	5.24	4.33	0.90
2025-12-28	4.69	3.84	0.86
2025-12-29	4.65	3.73	0.92
2025-12-30	4.60	3.65	0.95
2025-12-31	4.34	3.44	0.90
2026-12-01	3.50	3.11	0.39
2026-12-02	3.43	3.05	0.38
2026-12-03	3.33	2.93	0.40
2026-12-04	3.03	2.64	0.39
2026-12-05	3.22	2.84	0.38
2026-12-06	3.18	2.79	0.38
2026-12-07	3.32	2.93	0.39
2026-12-08	3.17	2.78	0.39
2026-12-09	3.46	3.05	0.41
2026-12-10	3.60	3.17	0.44
2026-12-11	3.35	2.95	0.40
2026-12-12	3.46	3.06	0.40
2026-12-13	3.46	3.07	0.39
2026-12-14	3.84	3.39	0.45
2026-12-15	3.68	3.25	0.44
2026-12-16	3.92	3.48	0.44
2026-12-17	3.91	3.44	0.47
2026-12-18	4.08	3.61	0.46
2026-12-19	4.38	3.91	0.47
2026-12-20	4.38	3.91	0.47
2026-12-21	4.74	4.22	0.51
2026-12-22	4.88	4.33	0.55
2026-12-23	5.26	4.68	0.57
2026-12-24	5.44	4.84	0.60
`;

const DATA_MTD = `
date	rev_halo_pack	rev_halo_payu	rev_simpati_pack	rev_simpati_payu	rev_byu_pack	rev_byu_payu	user_total	user_pack	user_payu	arpu_total	arpu_pack	arpu_payu	ticket_total	ticket_halo	ticket_simpati	ticket_byU	traveler	active_roamer	active_package
2025-12-24	25.61	7.65	55.59	7.15	0.82	0.02	494.33	324.18	282.38	194.18	250.46	52.40	218.46	245.82	209.65	134.20	691.82	343.36	258.08
2026-12-24	24.32	5.90	55.96	4.66	1.15	0.01	421.94	316.56	190.58	215.31	253.60	55.44	221.40	239.61	215.72	166.97	653.20	341.15	263.00
`;

const DATA_MTD_REV = `
date	dimensi	nama	rev
2025-12-24	Channel	MyTelkomsel	59.47
2025-12-24	Channel	DigiPOS	9.31
2025-12-24	Channel	Others	12.41
2025-12-24	Country	Saudi Arabia	24.48
2025-12-24	Country	Malaysia	13.03
2025-12-24	Country	China	10.47
2025-12-24	Country	Singapore	9.68
2025-12-24	Country	Japan	7.69
2026-12-24	Channel	MyTelkomsel	59.97
2026-12-24	Channel	DigiPOS	8.82
2026-12-24	Channel	Others	11.49
2026-12-24	Country	Saudi Arabia	22.70
2026-12-24	Country	Malaysia	12.31
2026-12-24	Country	China	11.77
2026-12-24	Country	Singapore	8.87
2026-12-24	Country	Japan	6.62
`;
