/* Bản dự phòng kho.json của pnghuy/tinhte-charts, dùng khi không tải được từ GitHub. Tạo bằng: npm run sync-data */
window.LAB = window.LAB || {};
LAB.KHO_SNAPSHOT = {
 "version": 1,
 "updated": "2026-12-04",
 "note": "Kho máy so sánh của Tinhte Chart Studio. Chart Studio đọc/ghi file này qua GitHub. Sửa tay thì giữ đúng format.",
 "tests": {
  "ai-local-decode-qwen3-8-27b-qwen3-6-35b": {
   "cat": "gpu",
   "series": [
    "Qwen3.8 27B",
    "Qwen3.6 35B-A3B"
   ],
   "sub": "Sinh token, không bật MTP · càng cao càng tốt",
   "title": "AI Local — Tốc độ Decode (Qwen3.8 27B / Qwen3.6 35B-A3B)",
   "unit": "token/s"
  },
  "ai-local-prefill-qwen3-8-27b": {
   "cat": "gpu",
   "series": null,
   "sub": "Qwen3.8 27B · xử lý prompt · càng cao càng tốt",
   "title": "AI Local — Tốc độ Prefill (Qwen3.8 27B)",
   "unit": "token/s"
  },
  "ai-local-toc-do-decode": {
   "cat": "gpu",
   "series": [
    "Qwen3 8B (Q4_K_M)",
    "Qwen3 14B (Q4_K_M)"
   ],
   "sub": "Sinh token · càng cao càng tốt",
   "title": "AI Local — Tốc độ Decode",
   "unit": "token/s"
  },
  "ai-local-toc-do-prefill": {
   "cat": "gpu",
   "series": [
    "Qwen3 8B (Q4_K_M)",
    "Qwen3 14B (Q4_K_M)"
   ],
   "sub": "Xử lý prompt · càng cao càng tốt",
   "title": "AI Local — Tốc độ Prefill",
   "unit": "token/s"
  },
  "cinebench-r15": {
   "cat": "cpu",
   "series": [
    "Đơn nhân",
    "Đa nhân"
   ],
   "sub": "Điểm càng cao càng tốt",
   "title": "Cinebench R15",
   "unit": "điểm"
  },
  "cinebench-r20": {
   "cat": "cpu",
   "series": [
    "Đơn nhân",
    "Đa nhân"
   ],
   "sub": "Điểm càng cao càng tốt",
   "title": "Cinebench R20",
   "unit": "điểm"
  },
  "cyberpunk-2077-1080p-low-settings": {
   "cat": "gpu",
   "series": null,
   "sub": "Số càng cao càng tốt",
   "title": "Cyberpunk 2077 1080p low settings",
   "unit": "FPS"
  },
  "cyberpunk-2077-1080p-low-settings-frame-gen-2x": {
   "cat": "gpu",
   "series": null,
   "sub": "Số càng cao càng tốt, riêng RTX 3050 không hỗ trợ",
   "title": "Cyberpunk 2077 1080p low settings + Frame Gen 2x",
   "unit": "FPS"
  },
  "pcmark-10-applications": {
   "cat": "cpu",
   "series": null,
   "sub": "Điểm càng cao càng tốt",
   "title": "PCMark 10 Applications",
   "unit": "điểm"
  },
  "procyon-ai-text-generation": {
   "cat": "gpu",
   "series": [
    "Phi-3.5 mini",
    "Mistral 7B",
    "Llama 3.1 8B",
    "Llama 2 13B"
   ],
   "sub": "Điểm càng cao càng tốt",
   "title": "UL Procyon AI Text Generation",
   "unit": "điểm"
  }
 },
 "devices": {
  "acer-nitro-propanel-anv16-core-5-205h-rtx-3050-65w-laptop": {
   "name": "Acer Nitro ProPanel ANV16",
   "cpu": "Core 5 205H",
   "gpu": "RTX 3050 65W",
   "type": "laptop",
   "measured": true,
   "scores": {
    "cinebench-2024": [
     108,
     580
    ],
    "geekbench-6": [
     2500,
     9411
    ],
    "geekbench-7": [
     2154,
     9388
    ],
    "3dmark-time-spy": [
     5020
    ],
    "3dmark-fire-strike": [
     10790
    ]
   }
  },
  "acer-nitro-propanel-core-7-240h-laptop": {
   "cpu": "Core 7 240H",
   "gpu": "",
   "measured": true,
   "name": "Acer Nitro ProPanel",
   "scores": {
    "cinebench-2024": [
     110,
     833
    ]
   },
   "type": "laptop"
  },
  "acer-nitro-propanel-core-i5-13420h-laptop": {
   "cpu": "Core i5-13420H",
   "gpu": "",
   "measured": true,
   "name": "Acer Nitro ProPanel",
   "scores": {
    "cinebench-2024": [
     97,
     520
    ]
   },
   "type": "laptop"
  },
  "acer-nitro-propanel-rtx-3050-65w-laptop": {
   "cpu": "",
   "gpu": "RTX 3050 65W",
   "measured": true,
   "name": "Acer Nitro ProPanel",
   "scores": {
    "3dmark-fire-strike": [
     10790
    ],
    "3dmark-time-spy": [
     5020
    ],
    "cyberpunk-2077-1080p-low-settings": [
     68
    ],
    "cyberpunk-2077-1080p-low-settings-frame-gen-2x": [
     68
    ]
   },
   "type": "laptop"
  },
  "acer-nitro-propanel-rtx-4050-75w-laptop": {
   "cpu": "",
   "gpu": "RTX 4050 75W",
   "measured": true,
   "name": "Acer Nitro ProPanel",
   "scores": {
    "3dmark-fire-strike": [
     14534
    ],
    "3dmark-time-spy": [
     8233
    ],
    "cyberpunk-2077-1080p-low-settings": [
     83
    ],
    "cyberpunk-2077-1080p-low-settings-frame-gen-2x": [
     120
    ]
   },
   "type": "laptop"
  },
  "acer-nitro-propanel-rtx-5050-75w-laptop": {
   "cpu": "",
   "gpu": "RTX 5050 75W",
   "measured": true,
   "name": "Acer Nitro ProPanel",
   "scores": {
    "3dmark-fire-strike": [
     20647
    ],
    "3dmark-time-spy": [
     8901
    ],
    "cyberpunk-2077-1080p-low-settings": [
     92
    ],
    "cyberpunk-2077-1080p-low-settings-frame-gen-2x": [
     135
    ]
   },
   "type": "laptop"
  },
  "aorus-rtx-5070-ti-infinity-16g-gpu-ref": {
   "cpu": "",
   "gpu": "",
   "measured": false,
   "name": "AORUS RTX 5070 Ti INFINITY 16G",
   "scores": {
    "3dmark-fire-strike": [
     67084
    ],
    "3dmark-port-royal": [
     20497
    ],
    "3dmark-time-spy": [
     28166
    ],
    "ai-local-toc-do-decode": [
     121,
     74
    ],
    "ai-local-toc-do-prefill": [
     5557,
     3265
    ]
   },
   "type": "gpu"
  },
  "asus-proart-p16-rtx-spark-n1x-laptop-ref": {
   "name": "ASUS ProArt P16",
   "cpu": "RTX Spark N1X",
   "gpu": "RTX Spark N1X",
   "type": "laptop",
   "measured": false,
   "scores": {
    "3dmark-time-spy": [
     12364
    ],
    "3dmark-fire-strike": [
     27406
    ],
    "3dmark-port-royal": [
     8870
    ],
    "ai-local-decode-qwen3-8-27b-qwen3-6-35b": [
     15,
     84
    ],
    "ai-local-prefill-qwen3-8-27b": [
     870
    ]
   }
  },
  "asus-vivobook-s16-snapdragon-x-laptop": {
   "cpu": "Snapdragon X",
   "gpu": "Adreno X1-45",
   "measured": true,
   "name": "ASUS Vivobook S16",
   "scores": {
    "3dmark-steel-nomad-light": [
     1750
    ],
    "cinebench-2024": [
     88,
     640
    ],
    "cinebench-2026": [
     1090,
     8150
    ],
    "geekbench-7": [
     1655,
     8768
    ],
    "pcmark-10-applications": [
     11450
    ]
   },
   "type": "laptop"
  },
  "asus-zenbook-14-core-ultra-5-125h-laptop": {
   "cpu": "Core Ultra 5 125H",
   "gpu": "Intel Arc (7 Xe)",
   "measured": true,
   "name": "ASUS Zenbook 14",
   "scores": {
    "3dmark-steel-nomad-light": [
     2610
    ],
    "cinebench-2024": [
     101,
     685
    ],
    "cinebench-2026": [
     1265,
     8720
    ],
    "geekbench-7": [
     2180,
     9250
    ],
    "pcmark-10-applications": [
     12300
    ]
   },
   "type": "laptop"
  },
  "asus-zenbook-14-ryzen-7-8840u-laptop": {
   "cpu": "Ryzen 7 8840U",
   "gpu": "Radeon 780M",
   "measured": true,
   "name": "ASUS Zenbook 14",
   "scores": {
    "3dmark-steel-nomad-light": [
     2760
    ],
    "cinebench-2024": [
     104,
     725
    ],
    "cinebench-2026": [
     1310,
     9300
    ],
    "geekbench-7": [
     2290,
     10350
    ],
    "pcmark-10-applications": [
     12850
    ]
   },
   "type": "laptop"
  },
  "core-ultra-5-125h-50w-laptop-ref": {
   "cpu": "Core Ultra 5 125H",
   "gpu": "Intel Arc (7 Xe)",
   "measured": false,
   "name": "Core Ultra 5 125H (50W)",
   "scores": {
    "3dmark-time-spy": [
     3546
    ],
    "cinebench-r23": [
     1553,
     11884
    ]
   },
   "type": "laptop",
   "chipOnly": true,
   "note": "50W"
  },
  "core-ultra-7-155h-55w-laptop-ref": {
   "cpu": "Core Ultra 7 155H",
   "gpu": "Intel Arc (8 Xe)",
   "measured": false,
   "name": "Core Ultra 7 155H (55W)",
   "scores": {
    "3dmark-time-spy": [
     3782
    ],
    "cinebench-r23": [
     1698,
     11675
    ]
   },
   "type": "laptop",
   "chipOnly": true,
   "note": "55W"
  },
  "core-ultra-7-258v-30w-laptop-ref": {
   "cpu": "Core Ultra 7 258V",
   "gpu": "Arc 140V",
   "measured": false,
   "name": "Core Ultra 7 258V (30W)",
   "scores": {
    "3dmark-time-spy": [
     4342
    ],
    "cinebench-r23": [
     1810,
     11268
    ]
   },
   "type": "laptop",
   "chipOnly": true,
   "note": "30W"
  },
  "core-ultra-x7-358h-arc-b390-laptop-ref": {
   "name": "Core Ultra X7 358H",
   "cpu": "Core Ultra X7 358H",
   "gpu": "Intel Arc B390",
   "type": "laptop",
   "measured": false,
   "scores": {
    "3dmark-time-spy": [
     6792
    ],
    "3dmark-fire-strike": [
     17025
    ],
    "3dmark-port-royal": [
     3980
    ]
   },
   "chipOnly": true
  },
  "core-ultra-x9-388h-intel-cong-bo-laptop-ref": {
   "cpu": "",
   "gpu": "",
   "measured": false,
   "name": "Core Ultra X9 388H (Intel công bố)",
   "scores": {
    "cinebench-2024": [
     132,
     1157
    ],
    "cinebench-2026": [
     541,
     4722
    ]
   },
   "type": "laptop"
  },
  "core-ultra-x9-388h-tinhte-do-laptop": {
   "cpu": "Core Ultra X9 388H",
   "gpu": "Arc B390",
   "measured": true,
   "name": "Core Ultra X9 388H (Tinhte đo)",
   "scores": {
    "cinebench-2024": [
     121,
     1153
    ],
    "cinebench-2026": [
     502,
     4733
    ],
    "geekbench-6": [
     2979,
     17513
    ],
    "3dmark-time-spy": [
     7868
    ]
   },
   "type": "laptop"
  },
  "crosshair-16-max-hx-core-ultra-9-290hx-plus-laptop": {
   "cpu": "Core Ultra 9 290HX Plus",
   "gpu": "RTX 5070 115W",
   "measured": true,
   "name": "Crosshair 16 Max HX",
   "scores": {
    "geekbench-6": [
     3200,
     21700
    ],
    "3dmark-time-spy": [
     13871
    ],
    "3dmark-port-royal": [
     8735
    ],
    "3dmark-fire-strike-extreme": [
     16856
    ],
    "3dmark-steel-nomad": [
     3001
    ]
   },
   "type": "laptop"
  },
  "dell-xps-14-ultra-x7-358h-laptop": {
   "cpu": "Ultra X7 358H",
   "gpu": "Arc B390",
   "measured": true,
   "name": "Dell XPS 14",
   "scores": {
    "3dmark-fire-strike": [
     12988
    ],
    "3dmark-time-spy": [
     6507
    ],
    "cinebench-2024": [
     123,
     806
    ],
    "geekbench-6": [
     2890,
     16745
    ]
   },
   "type": "laptop"
  },
  "expertbook-ultra-ultra-x7-358h-intel-arc-b390-laptop": {
   "cpu": "Ultra X7 358H",
   "gpu": "Intel Arc B390",
   "measured": true,
   "name": "ExpertBook Ultra",
   "scores": {
    "3dmark-fire-strike": [
     12993
    ],
    "3dmark-steel-nomad-light": [
     6095
    ],
    "3dmark-time-spy": [
     6722
    ],
    "cinebench-2024": [
     122,
     1109
    ],
    "cinebench-2026": [
     504,
     4533
    ],
    "geekbench-6": [
     2825,
     16506
    ]
   },
   "type": "laptop"
  },
  "geforce-rtx-5060-ti-16gb-gpu-ref": {
   "cpu": "",
   "gpu": "",
   "measured": false,
   "name": "GeForce RTX 5060 Ti 16GB",
   "scores": {
    "3dmark-fire-strike": [
     41770
    ],
    "3dmark-port-royal": [
     10147
    ],
    "3dmark-time-spy": [
     15566
    ],
    "ai-local-toc-do-decode": [
     69,
     41
    ],
    "ai-local-toc-do-prefill": [
     2965,
     1743
    ]
   },
   "type": "gpu"
  },
  "geforce-rtx-5070-12gb-gpu-ref": {
   "cpu": "",
   "gpu": "",
   "measured": false,
   "name": "GeForce RTX 5070 12GB",
   "scores": {
    "3dmark-fire-strike": [
     57926
    ],
    "3dmark-port-royal": [
     14323
    ],
    "3dmark-time-spy": [
     22520
    ],
    "ai-local-toc-do-decode": [
     86,
     54
    ],
    "ai-local-toc-do-prefill": [
     3488,
     2144
    ]
   },
   "type": "gpu"
  },
  "geforce-rtx-5070-laptop-laptop-ref": {
   "name": "GeForce RTX 5070 Laptop",
   "cpu": "",
   "gpu": "",
   "type": "laptop",
   "measured": false,
   "scores": {
    "3dmark-time-spy": [
     13171
    ],
    "3dmark-fire-strike": [
     35555
    ],
    "3dmark-port-royal": [
     8592
    ]
   }
  },
  "geforce-rtx-5080-16gb-gpu-ref": {
   "cpu": "",
   "gpu": "",
   "measured": false,
   "name": "GeForce RTX 5080 16GB",
   "scores": {
    "3dmark-fire-strike": [
     72960
    ],
    "3dmark-port-royal": [
     22224
    ],
    "3dmark-time-spy": [
     32650
    ],
    "ai-local-toc-do-decode": [
     129,
     81
    ],
    "ai-local-toc-do-prefill": [
     6410,
     3821
    ]
   },
   "type": "gpu"
  },
  "hp-omnibook-x-flip-14-ultra-5-325-intel-graphics-4-xe3-laptop": {
   "cpu": "Ultra 5 325",
   "gpu": "Intel Graphics 4 Xe3",
   "measured": true,
   "name": "HP OmniBook X Flip 14",
   "scores": {
    "cinebench-2026": [
     389,
     1701
    ],
    "procyon-battery": [
     586
    ]
   },
   "type": "laptop"
  },
  "hp-omnibook-x-flip-14-ultra-5-325-intel-graphics-4-xe3-laptop-ref": {
   "cpu": "Ultra 5 325",
   "gpu": "Intel Graphics 4 Xe3",
   "measured": false,
   "name": "HP OmniBook X Flip 14",
   "scores": {
    "3dmark-steel-nomad-light": [
     2285
    ],
    "geekbench-7": [
     2033,
     10967
    ]
   },
   "type": "laptop"
  },
  "macbook-air-m5-laptop": {
   "cpu": "M5",
   "gpu": "",
   "measured": true,
   "name": "MacBook Air",
   "scores": {
    "procyon-battery": [
     718
    ]
   },
   "type": "laptop"
  },
  "macbook-neo-laptop": {
   "cpu": "A18 Pro",
   "gpu": "",
   "measured": true,
   "name": "MacBook Neo",
   "scores": {
    "procyon-battery": [
     757
    ],
    "geekbench-6": [
     3537,
     8689
    ]
   },
   "type": "laptop"
  },
  "nvidia-dgx-spark-gb10-desktop-ref": {
   "name": "NVIDIA DGX Spark",
   "cpu": "GB10",
   "gpu": "GB10",
   "type": "desktop",
   "measured": false,
   "scores": {
    "ai-local-decode-qwen3-8-27b-qwen3-6-35b": [
     11,
     61
    ],
    "ai-local-prefill-qwen3-8-27b": [
     839
    ]
   }
  },
  "razer-blade-16-ryzen-ai-9-hx-370-rtx-5090-175w-laptop": {
   "cpu": "Ryzen AI 9 HX 370",
   "gpu": "RTX 5090 175W",
   "measured": true,
   "name": "Razer Blade 16",
   "scores": {
    "3dmark-time-spy": [
     24833
    ],
    "cinebench-2026": [
     442,
     3890
    ],
    "geekbench-6": [
     2905,
     15671
    ],
    "pcmark-10": [
     8113
    ]
   },
   "type": "laptop"
  },
  "ryzen-ai-9-hx-370-35w-laptop-ref": {
   "cpu": "Ryzen AI 9 HX 370",
   "gpu": "Radeon 890M",
   "measured": false,
   "name": "Ryzen AI 9 HX 370 (35W)",
   "scores": {
    "3dmark-time-spy": [
     4253
    ],
    "cinebench-r23": [
     1733,
     16985
    ]
   },
   "type": "laptop",
   "chipOnly": true,
   "note": "35W"
  },
  "ryzen-ai-9-hx-370-laptop-ref": {
   "cpu": "",
   "gpu": "",
   "measured": false,
   "name": "Ryzen AI 9 HX 370",
   "scores": {
    "cinebench-2024": [
     115,
     1173
    ]
   },
   "type": "laptop"
  },
  "ryzen-ai-max-395-radeon-8060s-laptop-ref": {
   "name": "Ryzen AI Max+ 395",
   "cpu": "Ryzen AI Max+ 395",
   "gpu": "Radeon 8060S",
   "type": "laptop",
   "measured": false,
   "scores": {
    "3dmark-time-spy": [
     10244
    ],
    "3dmark-fire-strike": [
     27470
    ],
    "3dmark-port-royal": [
     5184
    ],
    "ai-local-decode-qwen3-8-27b-qwen3-6-35b": [
     13,
     65
    ],
    "ai-local-prefill-qwen3-8-27b": [
     292
    ]
   },
   "chipOnly": true
  },
  "snapdragon-x-elite-laptop-ref": {
   "cpu": "",
   "gpu": "",
   "measured": false,
   "name": "Snapdragon X Elite",
   "scores": {
    "cinebench-2024": [
     130,
     989
    ]
   },
   "type": "laptop"
  },
  "strix-scar-18-2024-core-i9-14900hx-rtx-4090-175w-laptop": {
   "cpu": "Core i9-14900HX",
   "gpu": "RTX 4090 175W",
   "measured": true,
   "name": "Strix SCAR 18 2024",
   "scores": {
    "3dmark-fire-strike": [
     33899
    ],
    "3dmark-time-spy": [
     20495
    ],
    "cinebench-2024": [
     130,
     1999
    ],
    "geekbench-6": [
     3043,
     18721
    ]
   },
   "type": "laptop"
  },
  "strix-scar-18-2025-core-ultra-9-275hx-rtx-5090-175w-laptop": {
   "cpu": "Core Ultra 9 275HX",
   "gpu": "RTX 5090 175W",
   "measured": true,
   "name": "Strix SCAR 18 2025",
   "scores": {
    "3dmark-fire-strike": [
     40366
    ],
    "3dmark-time-spy": [
     24100
    ],
    "cinebench-2024": [
     137,
     2067
    ],
    "geekbench-6": [
     3133,
     21364
    ]
   },
   "type": "laptop"
  },
  "strix-scar-18-2026-core-ultra-9-290hx-plus-rtx-5090-175w-laptop": {
   "cpu": "Core Ultra 9 290HX Plus",
   "gpu": "RTX 5090 175W",
   "measured": true,
   "name": "Strix SCAR 18 2026",
   "scores": {
    "3dmark-fire-strike": [
     42971
    ],
    "3dmark-time-spy": [
     24103
    ],
    "cinebench-2024": [
     140,
     2366
    ],
    "geekbench-6": [
     3198,
     21965
    ]
   },
   "type": "laptop"
  },
  "thinkpad-t14-gen-7-ultra-x7-358h-laptop": {
   "cpu": "Ultra X7 358H",
   "gpu": "Arc B390",
   "measured": true,
   "name": "ThinkPad T14 Gen 7",
   "scores": {
    "3dmark-fire-strike": [
     12311
    ],
    "3dmark-time-spy": [
     6122
    ],
    "cinebench-2024": [
     120,
     889
    ],
    "geekbench-6": [
     2700,
     15687
    ]
   },
   "type": "laptop"
  },
  "thinkpad-x1-carbon-gen-14-ultra-x7-368h-laptop": {
   "cpu": "Ultra X7 368H",
   "gpu": "Arc B390",
   "measured": true,
   "name": "ThinkPad X1 Carbon Gen 14",
   "scores": {
    "3dmark-fire-strike": [
     8964
    ],
    "3dmark-time-spy": [
     3480
    ],
    "cinebench-2024": [
     115,
     845
    ],
    "geekbench-6": [
     2768,
     12089
    ]
   },
   "type": "laptop"
  },
  "tuf-a14-ryzen-7-350-radeon-8060s-laptop": {
   "cpu": "Ryzen AI 7 350",
   "gpu": "RTX 5060",
   "measured": true,
   "name": "TUF Gaming A14 2025",
   "scores": {
    "3dmark-time-spy": [
     10200
    ],
    "cinebench-2026": [
     395,
     3160
    ],
    "geekbench-6": [
     2810,
     12693
    ],
    "pcmark-10": [
     7963
    ]
   },
   "type": "laptop"
  },
  "vivobook-s-15-snapdragon-x-elite-laptop": {
   "cpu": "Snapdragon X Elite",
   "gpu": "",
   "measured": true,
   "name": "Vivobook S 15",
   "scores": {
    "cinebench-2026": [
     466,
     4099
    ],
    "geekbench-6": [
     2905,
     13299
    ]
   },
   "type": "laptop"
  },
  "vivobook-s14-radeon-890m-laptop": {
   "cpu": "",
   "gpu": "Radeon 890M",
   "measured": true,
   "name": "Vivobook S14",
   "scores": {
    "3dmark-steel-nomad-light": [
     6244
    ]
   },
   "type": "laptop"
  },
  "zenbook-14-ryzen-7-8840hs-radeon-780m-laptop-ref": {
   "cpu": "Ryzen 7 8840HS",
   "gpu": "Radeon 780M",
   "measured": false,
   "name": "Zenbook 14",
   "scores": {
    "3dmark-wild-life-extreme": [
     5551
    ],
    "geekbench-6": [
     2509,
     11738
    ]
   },
   "type": "laptop"
  },
  "zenbook-14-ryzen-ai-7-350-radeon-860m-laptop-ref": {
   "cpu": "Ryzen AI 7 350",
   "gpu": "Radeon 860M",
   "measured": false,
   "name": "Zenbook 14",
   "scores": {
    "3dmark-wild-life-extreme": [
     2698
    ],
    "geekbench-6": [
     2796,
     12440
    ]
   },
   "type": "laptop"
  },
  "zenbook-14-ultra-7-155h-intel-arc-laptop-ref": {
   "cpu": "Ultra 7 155H",
   "gpu": "Intel Arc (8 Xe)",
   "measured": false,
   "name": "Zenbook 14",
   "scores": {
    "3dmark-wild-life-extreme": [
     6443
    ],
    "geekbench-6": [
     2451,
     12360
    ]
   },
   "type": "laptop"
  },
  "zenbook-14-ultra-7-255h-arc-140t-laptop-ref": {
   "cpu": "Ultra 7 255H",
   "gpu": "Arc 140T",
   "measured": false,
   "name": "Zenbook 14",
   "scores": {
    "3dmark-wild-life-extreme": [
     5279
    ],
    "geekbench-6": [
     2605,
     12887
    ]
   },
   "type": "laptop"
  },
  "zenbook-14-ux3480aa-core-ultra-9-386h-intel-graphics-4-xe3-laptop": {
   "cpu": "Core Ultra 9 386H",
   "gpu": "Intel Graphics 4 Xe3",
   "measured": true,
   "name": "Zenbook 14 UX3480AA",
   "scores": {
    "3dmark-time-spy": [
     4733
    ],
    "3dmark-wild-life-extreme": [
     2899
    ],
    "cinebench-2024": [
     121,
     1020
    ],
    "cinebench-2026": [
     389,
     3973
    ],
    "cinebench-r23": [
     2103,
     17626
    ],
    "geekbench-6": [
     2812,
     15062
    ]
   },
   "type": "laptop"
  },
  "zenbook-a14-snapdragon-x2-elite-laptop": {
   "cpu": "Snapdragon X2 Elite",
   "gpu": "",
   "measured": true,
   "name": "Zenbook A14",
   "scores": {
    "cinebench-2026": [
     520,
     4621
    ],
    "geekbench-6": [
     3531,
     19703
    ]
   },
   "type": "laptop"
  },
  "zenbook-a16-snapdragon-x2-elite-extreme-adreno-x2-90-laptop": {
   "cpu": "Snapdragon X2 Elite Extreme",
   "gpu": "Adreno X2-90",
   "measured": true,
   "name": "Zenbook A16",
   "scores": {
    "3dmark-steel-nomad-light": [
     4450
    ],
    "cinebench-2026": [
     620,
     6935
    ],
    "geekbench-6": [
     3759,
     22751
    ]
   },
   "type": "laptop"
  },
  "zenbook-duo-2026-ultra-9-386h-laptop": {
   "cpu": "Core Ultra X9 388H",
   "gpu": "Arc B390",
   "measured": true,
   "name": "Zenbook DUO 2026",
   "scores": {
    "procyon-battery": [
     489
    ],
    "cinebench-2024": [
     121,
     1153
    ],
    "cinebench-2026": [
     502,
     4733
    ],
    "geekbench-6": [
     2979,
     17513
    ],
    "3dmark-time-spy": [
     7868
    ]
   },
   "type": "laptop"
  },
  "zenbook-duo-ultra-9-285h-arc-140t-laptop-ref": {
   "cpu": "Ultra 9 285H",
   "gpu": "Arc 140T",
   "measured": false,
   "name": "Zenbook DUO",
   "scores": {
    "3dmark-wild-life-extreme": [
     7260
    ],
    "geekbench-6": [
     2964,
     15950
    ]
   },
   "type": "laptop"
  },
  "zenbook-s-14-core-ultra-x7-laptop": {
   "cpu": "Core Ultra X7",
   "gpu": "",
   "measured": true,
   "name": "Zenbook S 14",
   "scores": {
    "procyon-battery": [
     565
    ]
   },
   "type": "laptop"
  },
  "zenbook-s-14-ultra-7-258v-arc-140v-laptop-ref": {
   "cpu": "Ultra 7 258V",
   "gpu": "Arc 140V",
   "measured": false,
   "name": "Zenbook S 14",
   "scores": {
    "3dmark-wild-life-extreme": [
     7443
    ],
    "geekbench-6": [
     2689,
     11118
    ]
   },
   "type": "laptop"
  },
  "zephyrus-duo-ultra-9-386h-rtx-5090-150w-laptop": {
   "cpu": "Ultra 9 386H",
   "gpu": "RTX 5090 150W",
   "measured": true,
   "name": "Zephyrus DUO",
   "scores": {
    "3dmark-time-spy": [
     21435
    ],
    "cinebench-2026": [
     516,
     5004
    ],
    "geekbench-6": [
     3120,
     17015
    ],
    "pcmark-10": [
     9568
    ]
   },
   "type": "laptop"
  },
  "zephyrus-g16-ultra-9-386h-rtx-5090-160w-laptop": {
   "cpu": "Ultra 9 386H",
   "gpu": "RTX 5090 160W",
   "measured": true,
   "name": "Zephyrus G16",
   "scores": {
    "3dmark-time-spy": [
     22388
    ],
    "cinebench-2026": [
     510,
     4550
    ],
    "geekbench-6": [
     3095,
     16960
    ],
    "pcmark-10": [
     9589
    ]
   },
   "type": "laptop"
  },
  "asus-zenbook-s-14-2026-ultra-9-386h-laptop": {
   "cpu": "Ultra 9 386H",
   "gpu": "Intel Graphics 4 Xe3",
   "measured": true,
   "name": "ASUS Zenbook S 14 2026",
   "scores": {
    "cinebench-2024": [
     111,
     736
    ],
    "pcmark-10": [
     6731
    ],
    "cinebench-r23": [
     1758,
     16451
    ],
    "cinebench-2026": [
     493,
     4698
    ],
    "3dmark-time-spy": [
     3326
    ]
   },
   "type": "laptop"
  },
  "msi-ge76-raider-core-i9-12900hk-rtx-3080-ti-laptop": {
   "cpu": "Core i9-12900HK",
   "gpu": "RTX 3080 Ti",
   "measured": true,
   "name": "MSI GE76 Raider",
   "scores": {
    "cinebench-r23": [
     1766,
     16509
    ],
    "3dmark-fire-strike": [
     26641
    ],
    "3dmark-fire-strike-extreme": [
     15647
    ],
    "3dmark-fire-strike-ultra": [
     8537
    ],
    "3dmark-time-spy": [
     13009
    ],
    "3dmark-time-spy-extreme": [
     6426
    ],
    "cinebench-r20": [
     711,
     6992
    ],
    "cinebench-r15": [
     264,
     2936
    ]
   },
   "type": "laptop"
  },
  "razer-blade-15-2022-core-i7-12800h-rtx-3080-ti-110w-laptop": {
   "cpu": "Core i7-12800H",
   "gpu": "RTX 3080 Ti 110W",
   "measured": true,
   "name": "Razer Blade 15 2022",
   "scores": {
    "cinebench-r23": [
     1804,
     12538
    ],
    "3dmark-fire-strike": [
     24926
    ],
    "3dmark-fire-strike-extreme": [
     13477
    ],
    "3dmark-fire-strike-ultra": [
     7280
    ],
    "3dmark-time-spy": [
     10890
    ],
    "3dmark-time-spy-extreme": [
     5113
    ],
    "cinebench-r20": [
     655,
     5543
    ],
    "cinebench-r15": [
     245,
     2563
    ]
   },
   "type": "laptop"
  },
  "razer-blade-14-2022-ryzen-9-6900hx-rtx-3080-ti-100w-laptop": {
   "cpu": "Ryzen 9 6900HX",
   "gpu": "RTX 3080 Ti 100W",
   "measured": true,
   "name": "Razer Blade 14 2022",
   "scores": {
    "cinebench-r23": [
     1508,
     11243
    ],
    "3dmark-fire-strike": [
     24900
    ],
    "3dmark-fire-strike-extreme": [
     13170
    ],
    "3dmark-fire-strike-ultra": [
     6991
    ],
    "3dmark-time-spy": [
     10302
    ],
    "3dmark-time-spy-extreme": [
     5026
    ],
    "cinebench-r20": [
     608,
     5462
    ],
    "cinebench-r15": [
     247,
     2318
    ]
   },
   "type": "laptop"
  },
  "msi-alpha-15-ryzen-7-5800h-rx-6600m-laptop": {
   "cpu": "Ryzen 7 5800H",
   "gpu": "RX 6600M",
   "measured": true,
   "name": "MSI Alpha 15",
   "scores": {
    "3dmark-fire-strike": [
     22618
    ],
    "3dmark-time-spy": [
     7281
    ],
    "3dmark-port-royal": [
     2952
    ],
    "cinebench-r20": [
     546,
     4579
    ],
    "cinebench-r15": [
     228,
     1994
    ]
   },
   "type": "laptop"
  },
  "msi-pulse-gl66-core-i7-11800h-rtx-3050-ti-60w-laptop": {
   "cpu": "Core i7-11800H",
   "gpu": "RTX 3050 Ti 60W",
   "measured": true,
   "name": "MSI Pulse GL66",
   "scores": {
    "3dmark-fire-strike": [
     13803
    ],
    "3dmark-time-spy": [
     4970
    ],
    "cinebench-r20": [
     567,
     4544
    ],
    "cinebench-r15": [
     224,
     1808
    ]
   },
   "type": "laptop"
  },
  "msi-bravo-15-ryzen-5-4600h-rx-5300m-laptop": {
   "cpu": "Ryzen 5 4600H",
   "gpu": "RX 5300M",
   "measured": true,
   "name": "MSI Bravo 15",
   "scores": {
    "pcmark-10": [
     5464
    ],
    "cinebench-r20": [
     439,
     3318
    ],
    "cinebench-r15": [
     171,
     1430
    ]
   },
   "type": "laptop"
  },
  "hp-zbook-firefly-14-g8-core-i5-1135g7-t500-laptop": {
   "cpu": "Core i5-1135G7",
   "gpu": "T500",
   "measured": true,
   "name": "HP ZBook Firefly 14 G8",
   "scores": {
    "pcmark-10": [
     4708
    ],
    "cinebench-r20": [
     508,
     1728
    ],
    "cinebench-r15": [
     194,
     821
    ]
   },
   "type": "laptop"
  },
  "asus-rog-zephyrus-m15-core-i7-10750h-gtx-1660-ti-laptop": {
   "cpu": "Core i7-10750H",
   "gpu": "GTX 1660 Ti",
   "measured": true,
   "name": "ASUS ROG Zephyrus M15",
   "scores": {
    "cinebench-r20": [
     451,
     2986
    ]
   },
   "type": "laptop"
  },
  "msi-gs66-stealth-core-i7-10750h-rtx-2060-laptop": {
   "cpu": "Core i7-10750H",
   "gpu": "RTX 2060",
   "measured": true,
   "name": "MSI GS66 Stealth",
   "scores": {
    "cinebench-r20": [
     444,
     2804
    ]
   },
   "type": "laptop"
  },
  "dell-precision-5550-core-i7-10750h-quadro-t1000-laptop": {
   "cpu": "Core i7-10750H",
   "gpu": "Quadro T1000",
   "measured": true,
   "name": "Dell Precision 5550",
   "scores": {
    "cinebench-r20": [
     466,
     2856
    ],
    "cinebench-r15": [
     187,
     1254
    ]
   },
   "type": "laptop"
  },
  "dell-precision-5750-core-i7-10750h-quadro-rtx-3000-max-q-laptop": {
   "cpu": "Core i7-10750H",
   "gpu": "Quadro RTX 3000 Max-Q",
   "measured": true,
   "name": "Dell Precision 5750",
   "scores": {
    "cinebench-r20": [
     467,
     3070
    ],
    "cinebench-r15": [
     198,
     1325
    ]
   },
   "type": "laptop"
  },
  "hp-envy-15-2020-core-i7-10750h-gtx-1660-ti-laptop": {
   "cpu": "Core i7-10750H",
   "gpu": "GTX 1660 Ti",
   "measured": true,
   "name": "HP Envy 15 2020",
   "scores": {
    "cinebench-r20": [
     461,
     3194
    ]
   },
   "type": "laptop"
  },
  "hp-pavilion-gaming-15-ryzen-5-4600h-gtx-1650-laptop": {
   "cpu": "Ryzen 5 4600H",
   "gpu": "GTX 1650",
   "measured": true,
   "name": "HP Pavilion Gaming 15",
   "scores": {
    "cinebench-r20": [
     403,
     3161
    ]
   },
   "type": "laptop"
  },
  "samsung-galaxy-book2-360-13-core-i7-1255u-iris-xe-laptop": {
   "cpu": "Core i7-1255U",
   "gpu": "Iris Xe (96 EU)",
   "measured": true,
   "name": "Samsung Galaxy Book2 360 13",
   "scores": {
    "cinebench-r20": [
     547,
     2262
    ],
    "cinebench-r15": [
     203,
     1092
    ],
    "pcmark-10": [
     3885
    ]
   },
   "type": "laptop"
  },
  "asus-rog-flow-z13-2025-ryzen-ai-max-plus-395-radeon-8060s-laptop": {
   "cpu": "Ryzen AI Max+ 395",
   "gpu": "Radeon 8060S",
   "measured": true,
   "name": "ASUS ROG Flow Z13 2025",
   "scores": {
    "cinebench-r23": [
     2029,
     29584
    ],
    "3dmark-time-spy": [
     10233
    ],
    "3dmark-steel-nomad": [
     1895
    ]
   },
   "type": "laptop"
  },
  "asus-tuf-gaming-16-2026-core-i5-14450hx-rtx-5050-85w-laptop-ref": {
   "cpu": "Core i5-14450HX",
   "gpu": "RTX 5050 85W",
   "measured": false,
   "name": "ASUS TUF Gaming 16 2026",
   "scores": {
    "cinebench-r23": [
     1838,
     13881
    ],
    "cinebench-2024": [
     108,
     719
    ],
    "cinebench-2026": [
     422,
     3392
    ],
    "geekbench-6": [
     2546,
     12068
    ],
    "geekbench-7": [
     2121,
     10855
    ],
    "3dmark-time-spy": [
     8648
    ],
    "3dmark-time-spy-extreme": [
     4266
    ],
    "3dmark-fire-strike": [
     20110
    ],
    "3dmark-fire-strike-extreme": [
     11433
    ],
    "3dmark-fire-strike-ultra": [
     5615
    ],
    "pcmark-10": [
     7292
    ]
   },
   "type": "laptop"
  },
  "asus-tuf-gaming-a14-2025-ryzen-ai-7-350-rtx-5060-laptop-ref": {
   "cpu": "Ryzen AI 7 350",
   "gpu": "RTX 5060",
   "measured": false,
   "name": "ASUS TUF Gaming A14 2025",
   "scores": {
    "cinebench-r23": [
     1976,
     18030
    ],
    "cinebench-2024": [
     115,
     953
    ],
    "geekbench-6": [
     2878,
     12693
    ],
    "geekbench-7": [
     2625,
     13905
    ],
    "procyon-office": [
     7823
    ],
    "procyon-photo": [
     7837
    ],
    "3dmark-time-spy": [
     11927
    ],
    "3dmark-time-spy-extreme": [
     5709
    ],
    "3dmark-fire-strike": [
     28460
    ],
    "3dmark-fire-strike-extreme": [
     14812
    ],
    "3dmark-fire-strike-ultra": [
     7477
    ],
    "3dmark-steel-nomad": [
     2678
    ],
    "3dmark-port-royal": [
     6604
    ],
    "3dmark-speed-way": [
     2944
    ],
    "pcmark-10": [
     8748
    ]
   },
   "type": "laptop"
  },
  "asus-tuf-gaming-a14-2024-ryzen-ai-9-hx-370-rtx-4060-100w-laptop-ref": {
   "cpu": "Ryzen AI 9 HX 370",
   "gpu": "RTX 4060 100W",
   "measured": false,
   "name": "ASUS TUF Gaming A14 2024",
   "scores": {
    "cinebench-r23": [
     1872,
     21972
    ],
    "cinebench-2024": [
     116,
     1198
    ],
    "geekbench-6": [
     2848,
     13507
    ],
    "3dmark-time-spy": [
     10521
    ],
    "3dmark-time-spy-extreme": [
     5183
    ],
    "3dmark-fire-strike": [
     23959
    ],
    "3dmark-fire-strike-extreme": [
     11981
    ],
    "3dmark-fire-strike-ultra": [
     5626
    ],
    "3dmark-port-royal": [
     5299
    ],
    "3dmark-speed-way": [
     2801
    ],
    "pcmark-10": [
     8165
    ]
   },
   "type": "laptop"
  },
  "asus-tuf-gaming-a14-2026-ryzen-ai-max-plus-392-radeon-8060s-laptop-ref": {
   "cpu": "Ryzen AI Max+ 392",
   "gpu": "Radeon 8060S",
   "measured": false,
   "name": "ASUS TUF Gaming A14 2026",
   "scores": {
    "cinebench-r23": [
     1958,
     27669
    ],
    "cinebench-2024": [
     110,
     1371
    ],
    "cinebench-2026": [
     616,
     5768
    ],
    "geekbench-6": [
     2902,
     18017
    ],
    "3dmark-time-spy": [
     10963
    ],
    "3dmark-time-spy-extreme": [
     5200
    ],
    "3dmark-fire-strike": [
     25116
    ],
    "3dmark-fire-strike-extreme": [
     12205
    ],
    "3dmark-steel-nomad": [
     2076
    ],
    "geekbench-7": [
     2674,
     23706
    ]
   },
   "type": "laptop"
  },
  "asus-tuf-gaming-a14-2026-ryzen-ai-max-plus-392-radeon-8060s-laptop": {
   "cpu": "Ryzen AI Max+ 392",
   "gpu": "Radeon 8060S",
   "measured": true,
   "name": "ASUS TUF Gaming A14 2026",
   "scores": {
    "ai-local-prefill-qwen3-8-27b": [
     290
    ],
    "ai-local-decode-qwen3-8-27b-qwen3-6-35b": [
     11,
     63
    ],
    "3dmark-steel-nomad": [
     2169
    ],
    "procyon-office": [
     7140
    ],
    "procyon-ai-text-generation": [
     1002,
     954,
     871,
     966
    ]
   },
   "type": "laptop"
  },
  "msi-ge66-raider-core-i7-10750h-rtx-2070-laptop": {
   "cpu": "Core i7-10750H",
   "gpu": "RTX 2070",
   "measured": true,
   "name": "MSI GE66 Raider",
   "scores": {
    "cinebench-r20": [
     452,
     3237
    ],
    "cinebench-r15": [
     177,
     1288
    ]
   },
   "type": "laptop"
  },
  "msi-gp66-leopard-core-i7-10870h-rtx-3060-laptop": {
   "cpu": "Core i7-10870H",
   "gpu": "RTX 3060",
   "measured": true,
   "name": "MSI GP66 Leopard",
   "scores": {
    "cinebench-r20": [
     455,
     3948
    ]
   },
   "type": "laptop"
  }
 }
};
LAB.META_SNAPSHOT = {
 "_note": "Thông tin thêm cho web Tinh tế Laptop Lab, khoá là id máy trong kho.json. Điểm benchmark vẫn nằm trong kho.json. Mẫu đầy đủ các trường (màn hình, pin, link bài, ảnh…): templates/sample-laptop-metadata.json trong repo pnghuy/PC-data-manager. \"hidden\": true để ẩn thẻ máy; \"show\": true để hiện thẻ cho máy chỉ có số tham khảo.",
 "acer-nitro-propanel-anv16-core-5-205h-rtx-3050-65w-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/11/9139071_review-Acer-Nitro-ProPanel-ANV16-pnghuy-01.jpg",
  "test_date": "2026-11",
  "tester": "pnghuy",
  "ram": "16GB"
 },
 "asus-proart-p16-rtx-spark-n1x-laptop-ref": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/11/9134686_Review-ASUS-ProArt-P16-RTX-Spark-pnghuy-15.jpg",
  "test_date": "2026-11",
  "show": true,
  "review_url": "https://tinhte.vn/thread/danh-gia-asus-proart-p16-rtx-spark-n1x-khi-nvidia-bat-dau-viet-lai-dinh-nghia-ve-may-tinh-ca-nhan.4192385/",
  "ram": "128GB",
  "notes": "AI local đo bằng llama.cpp, Q4_K_M, tắt MTP, VRAM cấp 64GB."
 },
 "asus-vivobook-s16-snapdragon-x-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/10/9109307_tinhte-huy-trai-nghiem-laptop-ASUS-Vivobook-S5608QA-2026-20.jpg",
  "test_date": "2026-10",
  "review_url": "https://tinhte.vn/thread/danh-gia-asus-vivobook-s16-s5608qa-26-trieu-cho-chiec-may-nay-thi-qua-ngon.4182508/",
  "ram": "16GB",
  "display": {
   "brightness": 400,
   "srgb": 98,
   "adobergb": 76,
   "dcip3": 75
  }
 },
 "zenbook-14-ux3480aa-core-ultra-9-386h-intel-graphics-4-xe3-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/10/9119364_tinhte-huy-laptop-ASUS-Zenbook-UX3480AA-10.jpg",
  "test_date": "2026-10",
  "review_url": "https://tinhte.vn/thread/danh-gia-asus-zenbook-14-oled-ux3480aa-2026-zenbook-da-lot-xac-hoan-toan.4186762/",
  "battery": {
   "wh": 70
  }
 },
 "hp-omnibook-x-flip-14-ultra-5-325-intel-graphics-4-xe3-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/10/9115361_tinhte-huy-Laptop-HP-OmniBook-X-Flip-18.jpg",
  "test_date": "2026-10"
 },
 "zenbook-a16-snapdragon-x2-elite-extreme-adreno-x2-90-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/09/9089974_review-asus-zenbook-A16-pnghuy-tinhte-08.jpg",
  "test_date": "2026-08",
  "review_url": "https://tinhte.vn/thread/danh-gia-asus-zenbook-a16-chip-manh-nhat-cua-qualcomm-tren-laptop-van-bi-phan-mem-kim-ham.4174373/",
  "ram": "24GB"
 },
 "acer-nitro-propanel-rtx-3050-65w-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/07/9056498_tinhte-huy-Acer-Nitro-ProPanel-ANV15-52-72BM-13.jpg",
  "test_date": "2026-08",
  "review_url": "https://tinhte.vn/thread/back-to-school-danh-gia-acer-nitro-propanel-laptop-gaming-quoc-dan-quay-lai-va-co-loi-hai-hon.4158616/"
 },
 "acer-nitro-propanel-rtx-4050-75w-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/07/9056498_tinhte-huy-Acer-Nitro-ProPanel-ANV15-52-72BM-13.jpg",
  "test_date": "2026-08",
  "review_url": "https://tinhte.vn/thread/back-to-school-danh-gia-acer-nitro-propanel-laptop-gaming-quoc-dan-quay-lai-va-co-loi-hai-hon.4158616/"
 },
 "acer-nitro-propanel-rtx-5050-75w-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/07/9056498_tinhte-huy-Acer-Nitro-ProPanel-ANV15-52-72BM-13.jpg",
  "test_date": "2026-08",
  "review_url": "https://tinhte.vn/thread/back-to-school-danh-gia-acer-nitro-propanel-laptop-gaming-quoc-dan-quay-lai-va-co-loi-hai-hon.4158616/"
 },
 "acer-nitro-propanel-core-7-240h-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/07/9056498_tinhte-huy-Acer-Nitro-ProPanel-ANV15-52-72BM-13.jpg",
  "test_date": "2026-08",
  "review_url": "https://tinhte.vn/thread/back-to-school-danh-gia-acer-nitro-propanel-laptop-gaming-quoc-dan-quay-lai-va-co-loi-hai-hon.4158616/"
 },
 "acer-nitro-propanel-core-i5-13420h-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/07/9056498_tinhte-huy-Acer-Nitro-ProPanel-ANV15-52-72BM-13.jpg",
  "test_date": "2026-08",
  "review_url": "https://tinhte.vn/thread/back-to-school-danh-gia-acer-nitro-propanel-laptop-gaming-quoc-dan-quay-lai-va-co-loi-hai-hon.4158616/"
 },
 "strix-scar-18-2026-core-ultra-9-290hx-plus-rtx-5090-175w-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/07/9068569_review-rog-strix-scar-18-2026-pnghuy-tinhte-38.jpg",
  "test_date": "2026-07",
  "review_url": "https://tinhte.vn/thread/danh-gia-asus-rog-strix-scar-18-2026-laptop-manh-nhat-cua-rog-nang-cap-ram-va-ssd-cuc-de.4164328/",
  "battery": {
   "wh": 90
  }
 },
 "thinkpad-x1-carbon-gen-14-ultra-x7-368h-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/07/9062503_review-lenovo-thinkpad-x1-carbon-gen14-pnghuy-12.jpg",
  "test_date": "2026-07",
  "review_url": "https://tinhte.vn/thread/danh-gia-lenovo-thinkpad-x1-carbon-gen-14-quiet-luxury.4159926/",
  "ram": "64GB",
  "battery": {
   "wh": 58
  },
  "display": {
   "size": 14,
   "resolution": "2.8K",
   "refresh_hz": 120,
   "panel": "OLED"
  }
 },
 "zephyrus-duo-ultra-9-386h-rtx-5090-150w-laptop": {
  "ref_scores": [
   "geekbench-6.da-nhan"
  ],
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/07/9053367_tinhte-huy-asus-ROG-Zephyrus-Duo-2026-20.jpg",
  "test_date": "2026-07",
  "review_url": "https://tinhte.vn/thread/danh-gia-asus-zephyrus-duo-2-man-hinh-200-trieu-ban-can-gi-o-no.4156681/",
  "battery": {
   "wh": 90
  },
  "notes": "GB6 đa nhân 17015 là điểm tham khảo XDA (https://www.xda-developers.com/review-asus-zephyrus-duo-2026/); tbreak đo 17029. Số cũ 9568 nhập nhầm từ PCMark 10."
 },
 "expertbook-ultra-ultra-x7-358h-intel-arc-b390-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/05/9027946_tinhte-huy-tren-tay-laptop-ASUS-ExpertBook-Ultra-20.jpg",
  "review_url": "https://tinhte.vn/thread/danh-gia-asus-expertbook-ultra-day-co-the-la-chiec-ultrabook-end-game-ma-ban-dang-tim-kiem.4145110/",
  "test_date": "2026-05",
  "ram": "32GB"
 },
 "zenbook-a14-snapdragon-x2-elite-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/06/9038176_tinhte-huy-laptop-ASUS-Zenbook-A14-UX3407-14.jpg",
  "review_url": "https://tinhte.vn/thread/danh-gia-asus-zenbook-a14-hieu-nang-ngon-may-rat-nhe-nhung-co-2-diem-anh-em-can-luu-y.4150307/",
  "test_date": "2026-06",
  "battery": {
   "wh": 70
  }
 },
 "macbook-neo-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/05/9016748_review-macbook-Neo-tinhte-pnghuy_16_Medium.png",
  "test_date": "2026-03",
  "tester": "pnghuy",
  "review_url": "https://tinhte.vn/thread/danh-gia-macbook-neo-dung-fomo-hay-tinh-tao.4133427/",
  "ram": "8GB",
  "display": {
   "size": 13,
   "resolution": "2408 x 1506",
   "refresh_hz": 60,
   "panel": "IPS LCD",
   "brightness": 538,
   "srgb": 96,
   "adobergb": 71,
   "dcip3": 71,
   "deltae": 1.44
  },
  "battery": {
   "wh": 36.5
  }
 },
 "crosshair-16-max-hx-core-ultra-9-290hx-plus-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/07/9063063_tinhte-huy-tren-tay-laptop-MSI-Crosshair-16-Max-24.jpg",
  "test_date": "2026-07",
  "tester": "pnghuy",
  "review_url": "https://tinhte.vn/thread/tren-tay-msi-crosshair-16-max-hx-2026-man-hinh-rat-dep-rtx-5070-12gb-tan-nhiet-ngon.4160947/",
  "ram": "32GB",
  "display": {
   "size": 16,
   "resolution": "2560 x 1600",
   "panel": "OLED",
   "brightness": 487.9,
   "srgb": 100,
   "adobergb": 86,
   "dcip3": 97,
   "deltae": 0.61,
   "contrast": "8230:1"
  }
 },
 "asus-zenbook-s-14-2026-ultra-9-386h-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/04/9002595_tinhte-huy-laptop-ASUS-Zenbook-S14-OLED-6.jpg",
  "test_date": "2026-04",
  "tester": "pnghuy",
  "review_url": "https://tinhte.vn/thread/danh-gia-asus-zenbook-s14-oled-2026-manh-hon-don-gian-hon-pin-van-tuyet-voi.4124647/",
  "battery": {
   "wh": 77
  }
 },
 "msi-ge76-raider-core-i9-12900hk-rtx-3080-ti-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2022/08/6090239_017_GE76_Raider_5.jpg",
  "test_date": "2022-08",
  "tester": "bk9sw",
  "review_url": "https://tinhte.vn/thread/trai-nghiem-core-i9-12900hk-tren-ge76-raider-cpu-laptop-gio-qua-manh.3553640/",
  "ram": "64GB",
  "display": {
   "size": 17.3,
   "resolution": "3840 x 2160",
   "refresh_hz": 120
  },
  "battery": {
   "wh": 99.9
  }
 },
 "razer-blade-15-2022-core-i7-12800h-rtx-3080-ti-110w-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2022/09/6130610_tinhte_razer_blade_15_10.jpg",
  "test_date": "2022-09",
  "tester": "bk9sw",
  "review_url": "https://tinhte.vn/thread/danh-gia-bo-doi-razer-blade-14-amd-va-blade-15-intel-the-he-moi.3566931/",
  "display": {
   "size": 15.6,
   "resolution": "1920 x 1080",
   "refresh_hz": 360,
   "panel": "IPS",
   "brightness": 340,
   "srgb": 97,
   "adobergb": 70
  }
 },
 "razer-blade-14-2022-ryzen-9-6900hx-rtx-3080-ti-100w-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2022/09/6130606_tinhte_razer_blade_14_11.jpg",
  "test_date": "2022-09",
  "tester": "bk9sw",
  "review_url": "https://tinhte.vn/thread/danh-gia-bo-doi-razer-blade-14-amd-va-blade-15-intel-the-he-moi.3566931/",
  "ram": "16GB",
  "display": {
   "size": 14,
   "resolution": "2560 x 1440",
   "refresh_hz": 165,
   "panel": "IPS",
   "srgb": 100,
   "adobergb": 86,
   "dcip3": 97
  }
 },
 "msi-alpha-15-ryzen-7-5800h-rx-6600m-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2021/10/5683719_tinhte_msi_alpha_15_13.jpg",
  "test_date": "2021-10",
  "tester": "bk9sw",
  "review_url": "https://tinhte.vn/thread/danh-gia-msi-alpha-15-mot-chiec-may-dat-chuan-amd-advantage-manh-me-rat-dang-de-xai.3414205/",
  "display": {
   "size": 15.6,
   "resolution": "1920 x 1080",
   "refresh_hz": 144,
   "brightness": 260,
   "srgb": 93,
   "adobergb": 63,
   "contrast": "1000:1"
  },
  "battery": {
   "wh": 90
  }
 },
 "msi-pulse-gl66-core-i7-11800h-rtx-3050-ti-60w-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2021/08/5616988_tinhte_msi_pulse_gl66_22.jpg",
  "test_date": "2021-08",
  "tester": "bk9sw",
  "review_url": "https://tinhte.vn/thread/danh-gia-msi-pulse-gl66-rtx-3050-ti-se-cho-anh-em-choi-game-tot-toi-dau.3392897/",
  "ram": "16GB",
  "display": {
   "size": 15.6,
   "resolution": "1920 x 1080",
   "refresh_hz": 144,
   "srgb": 92,
   "adobergb": 65
  },
  "battery": {
   "wh": 52
  }
 },
 "msi-bravo-15-ryzen-5-4600h-rx-5300m-laptop": {
  "image_url": "https://tinhte2.tinhte.vn/2020/06/5053406_MSI_Bravo_15_21.jpg",
  "test_date": "2020-06",
  "tester": "bk9sw",
  "review_url": "https://tinhte.vn/thread/trai-nghiem-msi-bravo-15-chiec-laptop-7nm-voi-ryzen-4000-6-nhan-rx-5300m-hieu-nang-gia-qua-tot.3150171/",
  "ram": "16GB",
  "display": {
   "size": 15.6,
   "resolution": "1920 x 1080",
   "refresh_hz": 60,
   "panel": "IPS",
   "srgb": 50
  },
  "battery": {
   "wh": 51
  }
 },
 "hp-zbook-firefly-14-g8-core-i5-1135g7-t500-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2022/12/6236138_tinhte_HP_Zbook_Firefly_14_G8_17.jpg",
  "test_date": "2022-12",
  "tester": "bk9sw",
  "review_url": "https://tinhte.vn/thread/hp-zbook-firefly-14-g8-chiec-may-tram-di-dong-nho-gon-rat-dang-xai.3603288/",
  "ram": "16GB",
  "display": {
   "size": 14,
   "resolution": "1920 x 1080",
   "refresh_hz": 60,
   "panel": "IPS",
   "brightness": 400,
   "srgb": 99,
   "adobergb": 70,
   "contrast": "1000:1"
  },
  "battery": {
   "wh": 53
  }
 },
 "asus-rog-zephyrus-m15-core-i7-10750h-gtx-1660-ti-laptop": {
  "image_url": "https://tinhte2.tinhte.vn/2020/10/5191129_tinhte_zephyrusm15-12.jpg",
  "test_date": "2020-10",
  "tester": "bk9sw",
  "review_url": "https://tinhte.vn/thread/danh-gia-asus-rog-zephyrus-m15-chiec-laptop-gaming-mong-ma-minh-dang-xai.3205875/",
  "ram": "16GB",
  "display": {
   "size": 15.6,
   "resolution": "1920 x 1080",
   "refresh_hz": 240,
   "panel": "IPS",
   "brightness": 280,
   "srgb": 97
  }
 },
 "msi-gs66-stealth-core-i7-10750h-rtx-2060-laptop": {
  "image_url": "https://tinhte2.tinhte.vn/2020/08/5114114_Tinhte.vn_MSI_GS66Stealth_9.jpg",
  "test_date": "2020-08",
  "tester": "bk9sw",
  "review_url": "https://tinhte.vn/thread/trai-nghiem-nhanh-gs66-stealth-thiet-ke-moi-hoan-thien-tot-hon-hieu-nang-on.3176342/",
  "ram": "16GB",
  "display": {
   "size": 15.6,
   "resolution": "1920 x 1080",
   "refresh_hz": 240,
   "panel": "IPS"
  },
  "battery": {
   "wh": 99.9
  }
 },
 "dell-precision-5550-core-i7-10750h-quadro-t1000-laptop": {
  "image_url": "https://tinhte2.tinhte.vn/2020/08/5104406_Dell_Precision_5550-33.jpg",
  "test_date": "2020-08",
  "tester": "bk9sw",
  "review_url": "https://tinhte.vn/thread/trai-nghiem-so-precision-5550-vs-5750-cung-cpu-nhung-khac-tan-nhiet-khac-hieu-nang-rtx-3000-manh.3173338/",
  "battery": {
   "wh": 86
  }
 },
 "dell-precision-5750-core-i7-10750h-quadro-rtx-3000-max-q-laptop": {
  "image_url": "https://tinhte2.tinhte.vn/2020/08/5104408_Dell-Precision-5750-tinhte-14.jpg",
  "test_date": "2020-08",
  "tester": "bk9sw",
  "review_url": "https://tinhte.vn/thread/trai-nghiem-so-precision-5550-vs-5750-cung-cpu-nhung-khac-tan-nhiet-khac-hieu-nang-rtx-3000-manh.3173338/",
  "battery": {
   "wh": 97
  }
 },
 "hp-envy-15-2020-core-i7-10750h-gtx-1660-ti-laptop": {
  "image_url": "https://tinhte2.tinhte.vn/2020/12/5247409_5233891_tinhte_hpenvy15_35.jpg",
  "test_date": "2020-12",
  "tester": "bk9sw",
  "review_url": "https://tinhte.vn/thread/chia-se-ve-chiec-envy-15-2020-cai-minh-thich-va-chua-thich-hieu-nang-va-man-hinh.3232955/",
  "ram": "16GB",
  "display": {
   "size": 15.6,
   "refresh_hz": 60,
   "brightness": 334,
   "srgb": 99,
   "adobergb": 78,
   "contrast": "940:1"
  }
 },
 "hp-pavilion-gaming-15-ryzen-5-4600h-gtx-1650-laptop": {
  "image_url": "https://tinhte2.tinhte.vn/2020/11/5219172_tinhte_hppaviliongaming15_22.jpg",
  "test_date": "2020-11",
  "tester": "bk9sw",
  "review_url": "https://tinhte.vn/thread/trai-nghiem-hp-pavilion-gaming-15-chay-amd-ryzen-dang-tung-xu.3219632/",
  "ram": "8GB",
  "display": {
   "size": 15.6,
   "resolution": "1920 x 1080",
   "refresh_hz": 144,
   "panel": "IPS"
  },
  "battery": {
   "wh": 52.5
  }
 },
 "samsung-galaxy-book2-360-13-core-i7-1255u-iris-xe-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2023/01/6313155_tinhte_galaxy_book2_360_3.jpg",
  "test_date": "2023-01",
  "tester": "bk9sw",
  "review_url": "https://tinhte.vn/thread/danh-gia-samsung-galaxy-book2-360-13-laptop-cua-samsung-xai-rat-duoc.3628568/",
  "ram": "16GB",
  "display": {
   "size": 13.3,
   "refresh_hz": 60,
   "panel": "AMOLED"
  }
 },
 "zephyrus-g16-ultra-9-386h-rtx-5090-160w-laptop": {
  "ref_scores": [
   "geekbench-6.da-nhan"
  ],
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/06/9043621_tinhte-huy-tren-tay-laptop-asus-ROG-Zephyrus-G16-11.jpg",
  "notes": "GB6 đa nhân 16960 là điểm tham khảo Tom's Guide (https://www.tomsguide.com/computing/gaming-laptops/asus-rog-zephyrus-g16-2026-review, bản RTX 5080, cùng Ultra 9 386H). Số cũ 9589 nhập nhầm từ PCMark 10."
 },
 "razer-blade-16-ryzen-ai-9-hx-370-rtx-5090-175w-laptop": {
  "image_url": "https://raw.githubusercontent.com/pnghuy/tinhte-charts/main/images/razer-blade-16-2025.jpg",
  "image_note": "Ảnh: Razer",
  "ref_scores": [
   "geekbench-6.da-nhan"
  ],
  "notes": "GB6 đa nhân 15671 là điểm tham khảo Notebookcheck (https://www.notebookcheck.net/2026-Razer-Blade-16-trades-away-AMD-for-Intel-with-great-results.1303680.0.html); Tom's Hardware 16025, XDA 15531. Số cũ 8113 nhập nhầm từ PCMark 10."
 },
 "zenbook-duo-2026-ultra-9-386h-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/05/9025015_review-ASUS-Zenbook-Duo-tinhte-pnghuy-1.jpg",
  "notes": "Id cũ còn chữ 386H nhưng máy là Core Ultra X9 388H (anh xác nhận 27/11/2026). Điểm CPU/GPU từ bài Panther Lake 4125712."
 },
 "core-ultra-x9-388h-tinhte-do-laptop": {
  "hidden": true
 },
 "asus-rog-flow-z13-2025-ryzen-ai-max-plus-395-radeon-8060s-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2025/03/8660114_tinhte-huy-trai-nghiem-ASUS-ROG-Flow-Z13-2025-34.jpg",
  "test_date": "2025-03",
  "tester": "pnghuy",
  "review_url": "https://tinhte.vn/thread/trai-nghiem-asus-rog-flow-z13-2025-sieu-chip-cua-amd-danh-cho-di-dong-co-gi-dac-biet.3966435/",
  "display": {
   "size": 13.4,
   "resolution": "2.5K",
   "refresh_hz": 180
  }
 },
 "tuf-a14-ryzen-7-350-radeon-8060s-laptop": {
  "ref_scores": [
   "geekbench-6.da-nhan"
  ],
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2025/11/8895474_AsusTUF-A14-10.jpg",
  "notes": "GB6 đa nhân 12693 là điểm tham khảo Tom's Guide (https://www.tomsguide.com/computing/gaming-laptops/asus-tuf-gaming-a14-2025-review, bản FA401KM Ryzen AI 7 350 + RTX 5060). Số cũ 7963 nhập nhầm từ PCMark 10. GPU RTX 5060 suy ra từ cấu hình FA401KM (chart bài ghi nhầm Radeon 8060S); id cũ còn chữ radeon-8060s."
 },
 "asus-tuf-gaming-16-2026-core-i5-14450hx-rtx-5050-85w-laptop-ref": {
  "review_url": "https://tinhte.vn/thread/danh-gia-asus-tuf-gaming-16-tan-nhiet-ngon-yen-tinh-thiet-ke-moi-dep-hon.4172356/",
  "ram": "16GB",
  "notes": "Điểm tham khảo FX610JH (i5-14450HX, RTX 5050 85W). Notebookcheck (https://www.notebookcheck.net/Budget-laptop-with-RTX-5050-Asus-TUF-Gaming-16-review.1445346.0.html): R23, CB2024, GB6 6.7, Time Spy, Fire Strike, PCMark 10. 91mobiles (https://www.91mobiles.com/reviews/asus-tuf-gaming-16-fx610jh-2026-review/amp/): CB2026, Time Spy Extreme, Fire Strike Extreme/Ultra. Smartprix (https://www.smartprix.com/bytes/asus-tuf-gaming-16-2026-review-is-it-the-most-sensible-rtx-5050-gaming-laptop-for-under-%E2%82%B92-lakh/): GB7 chế độ Performance."
 },
 "asus-tuf-gaming-a14-2025-ryzen-ai-7-350-rtx-5060-laptop-ref": {
  "review_url": "https://tinhte.vn/thread/asus-tuf-gaming-a14-can-bang-ca-hieu-nang-cau-hinh-dang-ve-lan-kich-thuoc.4074353/",
  "ram": "32GB",
  "notes": "Điểm tham khảo FA401KM (Ryzen AI 7 350, RTX 5060). HKEPC (hkepc.com/24558, bản 32GB, Turbo CPU 80W): R23, CB2024, Procyon Office/Photo, 3DMark, PCMark 10. Tom's Guide (https://www.tomsguide.com/computing/gaming-laptops/asus-tuf-gaming-a14-2025-review, bản 16GB): GB6. GB7 lấy từ Geekbench Browser (https://browser.geekbench.com/v7/cpu/696971, Turbo), chưa có review nào chạy."
 },
 "asus-tuf-gaming-a14-2024-ryzen-ai-9-hx-370-rtx-4060-100w-laptop-ref": {
  "review_url": "https://tinhte.vn/thread/asus-tuf-gaming-a14-2024-laptop-gaming-14-inch-mong-nhe-nhung-rat-manh.3951553/",
  "ram": "32GB",
  "notes": "Điểm tham khảo FA401UV (Ryzen AI 9 HX 370, RTX 4060 100W). Gadget Pilipinas (https://www.gadgetpilipinas.net/2024/09/asus-tuf-gaming-a14-laptop-review/, Turbo): CB2024, GB6, Time Spy, Fire Strike. Gadgets360 (https://www.gadgets360.com/laptops/reviews/asus-tuf-gaming-a14-review-6747416, 32GB): R23, PCMark 10. 91mobiles (https://www.91mobiles.com/reviews/asus-tuf-gaming-a14-2026-review/): Time Spy Extreme, Fire Strike Extreme. Tom's Guide (https://www.tomsguide.com/computing/laptops/asus-tuf-gaming-a14-review): Fire Strike Ultra, Port Royal. TweakTown (https://www.tweaktown.com/reviews/10977/asus-rog-zephyrus-g16-strix-point-apu-rtx-4070-laptop-gpu-gaming/index.html): Speed Way. Steel Nomad chưa nhập vì các nguồn mâu thuẫn (2029–2569)."
 },
 "asus-tuf-gaming-a14-2026-ryzen-ai-max-plus-392-radeon-8060s-laptop-ref": {
  "review_url": "https://tinhte.vn/thread/danh-gia-tuf-a14-ai-tuf-gaming-a14-2026-khong-con-la-laptop-gaming-don-thuan-nua.4198210/",
  "ram": "64GB",
  "notes": "Điểm tham khảo FA401EA (Ryzen AI Max+ 392, Radeon 8060S). MyFixGuide (https://www.myfixguide.com/asus-tuf-gaming-a14-2026-fa401ea-review/, bản 32GB): R23, CB2024, CB2026, Time Spy, Fire Strike. Moneycontrol (https://www.moneycontrol.com/technology/asus-tuf-gaming-a14-2026-review-built-for-work-ready-for-play-article-13869537.html, bản 64GB): GB6. 91mobiles (https://www.91mobiles.com/reviews/asus-tuf-gaming-a14-2026-review/): Time Spy Extreme, Fire Strike Extreme. Steel Nomad 2076 theo iLLGaming (https://illgaming.net/asus-tuf-gaming-a14-review-2026-ryzen-ai-max-392/, Performance, cắm sạc; Gadgets360 đo 1634), tạm dùng tới khi Tinh tế đo lại. GB7 theo Geekbench Browser (https://browser.geekbench.com/v7/cpu/638057), 1 mẫu, anh xác nhận chạy Windows. Procyon chờ Tinh tế đo."
 },
 "asus-tuf-gaming-a14-2026-ryzen-ai-max-plus-392-radeon-8060s-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/12/9150678_tinhte-huy-trai-nghiem-TUF-A14-AI-04.jpg",
  "test_date": "2026-12",
  "tester": "pnghuy",
  "review_url": "https://tinhte.vn/thread/danh-gia-tuf-a14-ai-tuf-gaming-a14-2026-ai-local-gaming-creator-chiec-may-nay-lam-duoc-het.4198210/",
  "ram": "64GB",
  "display": {
   "size": 14,
   "resolution": "2560 x 1600",
   "refresh_hz": 165,
   "panel": "IPS LCD BOE NE140QDM-NX8",
   "brightness": 455,
   "srgb": 98,
   "adobergb": 75,
   "dcip3": 76,
   "deltae": 1.61,
   "contrast": "1700:1"
  },
  "battery": {
   "wh": 73
  },
  "notes": "AI local đo bằng llama.cpp, Q4_K_M, tắt MTP, VRAM cấp 32GB. Decode Qwen3.8 27B ở context 150.000 token khoảng 8 token/s. Procyon AI Text Generation chạy ONNXRuntime-DirectML 1.20.1 (GPU). Điểm CPU/3DMark ở mục -ref là số tham khảo từ web."
 },
 "msi-ge66-raider-core-i7-10750h-rtx-2070-laptop": {
  "image_url": "https://tinhte2.tinhte.vn/2020/06/5057360_msi-gaming-tinhte3.jpg",
  "test_date": "2020-06",
  "tester": "bk9sw",
  "review_url": "https://tinhte.vn/thread/trai-nghiem-msi-ge66-raider-thiet-ke-moi-hieu-nang-tot-gia-55-trieu.3151918/",
  "ram": "16GB",
  "display": {
   "size": 15.6,
   "resolution": "1920 x 1080",
   "refresh_hz": 240,
   "panel": "IPS",
   "brightness": 300,
   "srgb": 90,
   "adobergb": 65,
   "contrast": "1000:1"
  },
  "battery": {
   "wh": 99.9
  },
  "notes": "R20 3237/452 là lần chạy cao nhất (chế độ Turbo + Cooler Boost), cũng là số bk9sw dùng khi so sánh ở bài MSI Bravo 15. R15 1288/177 là lần cao nhất trong 5 lần chạy ở Extreme Performance; không dùng 1319 vì chart theo chế độ trong bài bị lặp số giữa R15 và Time Spy CPU."
 },
 "msi-gp66-leopard-core-i7-10870h-rtx-3060-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2021/03/5400432_tinhte_msigp66_23.jpg",
  "test_date": "2020-12",
  "tester": "bk9sw",
  "notes": "Không tìm thấy bài riêng; điểm lấy từ chart so sánh trong bài HP Envy 15 2020 (https://tinhte.vn/thread/x.3232955/). Chart bài MSI Alpha 15 có lần đo khác ở 67 W: R20 3572/442, R15 1580/184; kho giữ số không giới hạn điện như các máy khác."
 },
 "zenbook-s-14-core-ultra-x7-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/04/9002595_tinhte-huy-laptop-ASUS-Zenbook-S14-OLED-6.jpg"
 },
 "macbook-air-m5-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/04/8997996_tinhte-tu-unbox-macbook-air-m5-9.jpg"
 },
 "strix-scar-18-2025-core-ultra-9-275hx-rtx-5090-175w-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2026/07/9068569_review-rog-strix-scar-18-2026-pnghuy-tinhte-38.jpg",
  "image_note": "Ảnh bản 2026"
 },
 "strix-scar-18-2024-core-i9-14900hx-rtx-4090-175w-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2024/01/8233826_trainghiem-ROG-Strix-SCAR-18-2024-tinhte15.jpg"
 },
 "asus-zenbook-14-core-ultra-5-125h-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2024/02/8260804_tren-tay-asus-zenbook-ux3405-tinhte-19.jpg"
 },
 "asus-zenbook-14-ryzen-7-8840u-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2025/03/8658931_tinhte-migo-laptop-ASUS-Zenbook-14-UM3406KA-11.jpg"
 },
 "vivobook-s14-radeon-890m-laptop": {
  "image_url": "https://photo2.tinhte.vn/data/attachment-files/2024/08/8435568_trainghiem-ASUS-vivobook-s-14-OLED_-15.jpg"
 },
 "vivobook-s-15-snapdragon-x-elite-laptop": {
  "image_url": "https://storage-tinhte.vncdn.vn/data/attachment-files/vnetwork/2024/06/8353066_cf82e6e4378e68efd2ce4a40029a9516.jpg"
 }
};
