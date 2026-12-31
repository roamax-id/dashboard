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
2026-12-25	4.80	4.25	0.55
2026-12-26	5.05	4.44	0.61
2026-12-27	4.60	3.98	0.62
2026-12-28	4.86	4.16	0.70
2026-12-29	4.61	3.93	0.68
2026-12-30	4.63	3.91	0.73
`;

const DATA_MTD = `
date	rev_halo_pack	rev_halo_payu	rev_simpati_pack	rev_simpati_payu	rev_byu_pack	rev_byu_payu	user_total	user_pack	user_payu	arpu_total	arpu_pack	arpu_payu	ticket_total	ticket_halo	ticket_simpati	ticket_byU	traveler	active_roamer	active_package
2025-12-30	33.73	10.94	72.67	9.22	1.05	0.03	626.76	422.94	362.94	201.92	251.57	55.55	215.31	244.26	207.19	102.62	927.87	479.88	355.49
2026-12-30	32.07	8.33	72.57	6.12	1.46	0.02	528.84	405.70	243.75	225.17	257.92	59.25	221.02	240.37	214.82	165.72	833.16	446.70	340.97
`;

const DATA_MTD_REV = `
date	dimensi	nama	rev
2025-12-30	Channel	MyTelkomsel	79.18
2025-12-30	Channel	DigiPOS	11.28
2025-12-30	Channel	Others	15.93
2025-12-30	Country	Saudi Arabia	30.86
2025-12-30	Country	Malaysia	17.94
2025-12-30	Country	China	13.71
2025-12-30	Country	Singapore	12.77
2025-12-30	Country	Japan	10.46
2026-12-30	Channel	MyTelkomsel	79.34
2026-12-30	Channel	DigiPOS	10.70
2026-12-30	Channel	Others	14.61
2026-12-30	Country	Saudi Arabia	28.71
2026-12-30	Country	Malaysia	16.43
2026-12-30	Country	China	15.96
2026-12-30	Country	Singapore	11.38
2026-12-30	Country	Japan	9.41
`;
