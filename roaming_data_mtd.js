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
2025-12-02	3.36	2.75	0.61
2025-12-03	3.50	2.86	0.65
2025-12-04	3.51	2.87	0.64
2025-12-05	3.37	2.76	0.61
2025-12-06	3.44	2.85	0.59
2025-12-07	3.35	2.78	0.57
2025-12-08	3.60	2.99	0.61
2025-12-09	3.42	2.88	0.53
2025-12-10	3.58	3.05	0.53
2025-12-11	3.71	3.17	0.54
2025-12-12	3.44	2.91	0.53
2025-12-13	3.85	3.30	0.54
2025-12-14	3.90	3.39	0.52
2025-12-15	4.13	3.54	0.59
2025-12-16	4.07	3.47	0.59
2025-12-17	4.20	3.59	0.61
2025-12-18	4.32	3.67	0.65
2025-12-19	4.32	3.67	0.65
2025-12-20	4.91	4.27	0.64
2025-12-21	4.89	4.23	0.66
2025-12-22	5.34	4.58	0.76
2025-12-23	5.41	4.64	0.77
2025-12-24	5.75	4.93	0.82
2025-12-25	5.85	5.04	0.81
2025-12-26	5.76	4.83	0.93
2025-12-27	5.23	4.33	0.90
2025-12-28	4.69	3.84	0.86
2025-12-29	4.65	3.73	0.92
2025-12-30	4.60	3.66	0.94
2025-12-31	4.30	3.40	0.90
2026-12-01	3.50	3.11	0.39
`;

const DATA_MTD = `
date	rev_halo_pack	rev_halo_payu	rev_simpati_pack	rev_simpati_payu	rev_byu_pack	rev_byu_payu	user_total	user_pack	user_payu	arpu_total	arpu_pack	arpu_payu	ticket_total	ticket_halo	ticket_simpati	ticket_byU	traveler	active_roamer	active_package
2025-12-01	0.74	0.25	2.15	0.34	0.03	0.00	28.77	13.44	17.15	120.92	214.96	34.39	212.63	217.00	211.71	178.15	29.03	13.01	9.10
2026-12-01	0.700	0.210	2.350	0.180	0.060	0.000	23.450	13.960	10.740	146.600	218.570	35.950	217.340	207.760	221.050	193.760	27.240	12.980	9.270
`;

const DATA_MTD_REV = `
date	dimensi	nama	rev
2025-12-01	Channel	MyTelkomsel	1.94
2025-12-01	Channel	DigiPOS	0.51
2025-12-01	Channel	Others	0.44
2025-12-01	Country	Saudi Arabia	1.13
2025-12-01	Country	Malaysia	0.44
2025-12-01	Country	China	0.31
2025-12-01	Country	Singapore	0.30
2025-12-01	Country	Japan	0.25
2026-12-01	Channel	MyTelkomsel	2.03
2026-12-01	Channel	DigiPOS	0.57
2026-12-01	Channel	Others	0.45
2026-12-01	Country	Saudi Arabia	1.16
2026-12-01	Country	Malaysia	0.40
2026-12-01	Country	China	0.35
2026-12-01	Country	Singapore	0.26
2026-12-01	Country	Japan	0.20
`;
