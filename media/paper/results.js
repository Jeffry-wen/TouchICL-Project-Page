// Paper Tables 1–6 and 9, Figure 5, verified TacMind outcomes and OpenViTac replay data.
// Metric rows for interruption list the name, unit, pair count, continue value and interrupt value.
// Rotation records elapsed milliseconds and the two angles in degrees since the first alert.
// Score order in the three-method comparison is TouchICL, TacTalent, GPT-GEAR.
window.TOUCHICL_RESULTS = {
  "benchmarks": [
    {
      "name": "OpenViTac",
      "mean": [
        93.46,
        81.92,
        80.77
      ],
      "scores": [
        [
          "Empty can selection",
          85.0,
          55.0,
          15.0
        ],
        [
          "Fragile chip",
          95.0,
          100.0,
          80.0
        ],
        [
          "Hardness",
          100.0,
          100.0,
          95.0
        ],
        [
          "USB insertion",
          100.0,
          90.0,
          100.0
        ],
        [
          "Block insertion v1",
          95.0,
          60.0,
          40.0
        ],
        [
          "Block v2 · Cube",
          90.0,
          40.0,
          65.0
        ],
        [
          "Block v2 · Half cylinder",
          80.0,
          90.0,
          100.0
        ],
        [
          "Block v2 · Hexagon",
          100.0,
          70.0,
          100.0
        ],
        [
          "Drawer opening",
          100.0,
          100.0,
          100.0
        ],
        [
          "Roughness classification",
          100.0,
          100.0,
          100.0
        ],
        [
          "Roughness regrasp",
          100.0,
          100.0,
          100.0
        ],
        [
          "Gear assembly",
          100.0,
          100.0,
          100.0
        ],
        [
          "Weight classification",
          70.0,
          60.0,
          55.0
        ]
      ],
      "reference": [
        [
          "π0.5",
          48,
          39,
          60,
          14,
          9,
          9.3,
          99,
          64,
          52,
          87,
          53,
          48.6
        ],
        [
          "N₀-VTLA",
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          51.1
        ],
        [
          "N₀-TWAM",
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          53.3
        ],
        [
          "FTP-1",
          50,
          60,
          100,
          27,
          12,
          8.3,
          94,
          100,
          78,
          83,
          61,
          61.2
        ],
        [
          "OpenVTLA",
          73,
          69,
          99,
          27,
          11,
          8.0,
          99,
          100,
          90,
          91,
          89,
          68.7
        ]
      ],
      "mean11": [
        94.09,
        84.7,
        79.39
      ],
      "referenceTasks": [
        "Empty can selection",
        "Fragile chip",
        "Hardness",
        "USB insertion",
        "Block insertion v1",
        "Block v2 · All 3 shapes",
        "Drawer opening",
        "Roughness classification",
        "Roughness regrasp",
        "Gear assembly",
        "Weight classification"
      ]
    },
    {
      "name": "UniVTAC",
      "mean": [
        96.25,
        94.38,
        92.5
      ],
      "scores": [
        [
          "Grasp classification",
          100.0,
          100.0,
          100.0
        ],
        [
          "HDMI insertion",
          90.0,
          90.0,
          100.0
        ],
        [
          "Hole insertion",
          90.0,
          100.0,
          65.0
        ],
        [
          "Tube insertion",
          90.0,
          75.0,
          95.0
        ],
        [
          "Bottle lifting",
          100.0,
          100.0,
          100.0
        ],
        [
          "Can lifting",
          100.0,
          100.0,
          80.0
        ],
        [
          "Key extraction",
          100.0,
          90.0,
          100.0
        ],
        [
          "Bottle shelving",
          100.0,
          100.0,
          100.0
        ]
      ],
      "reference": [
        [
          "π0.5",
          100,
          30,
          72,
          72,
          96,
          58,
          14,
          10,
          56.5
        ],
        [
          "UniVTAC-ACT",
          99,
          28,
          24,
          56,
          71,
          29,
          46,
          31,
          48.0
        ],
        [
          "FTP-1",
          100,
          3,
          64,
          79,
          97,
          65,
          48,
          47,
          62.9
        ],
        [
          "CaTS",
          50,
          53.3,
          64.4,
          88.9,
          70,
          63.3,
          50,
          66.7,
          63.3
        ],
        [
          "VISTA",
          100,
          40,
          55,
          95,
          80,
          92.5,
          97.5,
          87.5,
          80.9
        ],
        [
          "N₀-VTLA",
          100,
          25,
          95,
          99,
          99,
          88,
          99,
          60,
          83.1
        ],
        [
          "N₀-TWAM",
          94,
          68,
          99,
          98,
          58,
          93,
          79,
          87,
          84.5
        ],
        [
          "Contact-WAM",
          100,
          46,
          100,
          100,
          100,
          88,
          100,
          88,
          90.3
        ],
        [
          "TouchWAM",
          100,
          80,
          100,
          99,
          98,
          74,
          99,
          94,
          93.0
        ]
      ],
      "referenceTasks": [
        "Grasp classification",
        "HDMI insertion",
        "Hole insertion",
        "Tube insertion",
        "Bottle lifting",
        "Can lifting",
        "Key extraction",
        "Bottle shelving"
      ]
    },
    {
      "name": "TacMind",
      "mean": [
        68.04,
        59.46,
        50.18
      ],
      "scores": [
        [
          "Dynamic manipulation (11)",
          57.73,
          43.18,
          24.55
        ],
        [
          "Precision manipulation (6)",
          40.83,
          29.17,
          20.83
        ],
        [
          "Recognition (11)",
          93.18,
          92.27,
          91.82
        ]
      ],
      "reference": [
        [
          "N₀-VTLA",
          3.6,
          6.7,
          22.7,
          11.8
        ],
        [
          "ACT",
          20.0,
          16.7,
          19.6,
          19.1
        ],
        [
          "Openπ0.5",
          3.2,
          12.5,
          47.3,
          22.5
        ],
        [
          "OpenDM",
          16.4,
          10.8,
          48.2,
          27.7
        ],
        [
          "TacMind-0",
          19.1,
          20.8,
          56.4,
          34.1
        ]
      ]
    }
  ],
  "overall": [
    85.92,
    78.59,
    74.48
  ],
  "physical": [
    [
      "Gear assembly",
      80,
      0
    ],
    [
      "Key unlocking",
      80,
      100
    ],
    [
      "Board erasing",
      100,
      20
    ],
    [
      "Plate wiping",
      80,
      60
    ],
    [
      "Overall",
      85.0,
      45.0
    ]
  ],
  "efficiency": [
    [
      26.59,
      34.04,
      73.84
    ],
    [
      13.68,
      36.82,
      16.51
    ],
    [
      159.07,
      172.29,
      330.62
    ],
    [
      316.75,
      737.42,
      469.94
    ],
    [
      624.84,
      1588.21,
      1380.83
    ],
    [
      1.06,
      2.67,
      2.05
    ]
  ],
  "components": [
    [
      "TacTalent",
      64.17,
      31.15,
      36.13,
      1530.83
    ],
    [
      "TacTalent + CCC",
      68.33,
      27.68,
      33.77,
      1263.83
    ],
    [
      "TouchICL w/o CCC",
      79.17,
      31.13,
      14.68,
      744.37
    ],
    [
      "TouchICL w/o ARG",
      75.0,
      27.66,
      20.69,
      1192.47
    ],
    [
      "TouchICL w/o skills",
      76.67,
      27.66,
      13.55,
      690.6
    ],
    [
      "Full TouchICL",
      83.33,
      27.66,
      14.55,
      715.41
    ]
  ],
  "selection": [
    [
      "TacTalent",
      31.15,
      31.71,
      64.17
    ],
    [
      "Uniform sampling",
      27.55,
      39.02,
      61.67
    ],
    [
      "CCC w/o touch",
      27.47,
      39.02,
      66.67
    ],
    [
      "CCC (Ours)",
      27.68,
      53.66,
      68.33
    ]
  ],
  "evolution": [
    {
      "updates": 0,
      "skills": 12,
      "added": 0,
      "revised": 0,
      "evolution": {
        "rate": 83.33,
        "successes": 100,
        "episodes": 120
      },
      "test": {
        "rate": 74.17,
        "successes": 89,
        "episodes": 120,
        "recovered": 0,
        "lost": 0
      }
    },
    {
      "updates": 1,
      "skills": 20,
      "added": 8,
      "revised": 3,
      "evolution": {
        "rate": 86.67,
        "successes": 104,
        "episodes": 120
      },
      "test": {
        "rate": 84.17,
        "successes": 101,
        "episodes": 120,
        "recovered": 18,
        "lost": 6
      }
    },
    {
      "updates": 2,
      "skills": 20,
      "added": 0,
      "revised": 5,
      "evolution": {
        "rate": 86.67,
        "successes": 104,
        "episodes": 120
      },
      "test": {
        "rate": 79.17,
        "successes": 95,
        "episodes": 120,
        "recovered": 16,
        "lost": 10
      }
    },
    {
      "updates": 3,
      "skills": 20,
      "added": 0,
      "revised": 6,
      "evolution": {
        "rate": 84.17,
        "successes": 101,
        "episodes": 120
      },
      "test": {
        "rate": 75.83,
        "successes": 91,
        "episodes": 120,
        "recovered": 16,
        "lost": 14
      }
    },
    {
      "updates": 4,
      "skills": 20,
      "added": 0,
      "revised": 11,
      "evolution": {
        "rate": 81.67,
        "successes": 98,
        "episodes": 120
      },
      "test": {
        "rate": 78.33,
        "successes": 94,
        "episodes": 120,
        "recovered": 17,
        "lost": 12
      }
    }
  ],
  "efficiencyN": 257,
  "tacmindTasks": [
    {
      "id": "dynamic0",
      "name": "Moving power socket",
      "group": "dynamic",
      "successes": 9,
      "trials": 20
    },
    {
      "id": "dynamic1",
      "name": "Moving bulb socket",
      "group": "dynamic",
      "successes": 0,
      "trials": 15
    },
    {
      "id": "dynamic2",
      "name": "Moving USB port",
      "group": "dynamic",
      "successes": 10,
      "trials": 20
    },
    {
      "id": "dynamic3",
      "name": "Moving tube holder",
      "group": "dynamic",
      "successes": 18,
      "trials": 20
    },
    {
      "id": "dynamic4",
      "name": "Tube from a conveyor",
      "group": "dynamic",
      "successes": 14,
      "trials": 20
    },
    {
      "id": "dynamic5",
      "name": "Moving keyhole",
      "group": "dynamic",
      "successes": 16,
      "trials": 20
    },
    {
      "id": "dynamic6",
      "name": "Key from a conveyor",
      "group": "dynamic",
      "successes": 8,
      "trials": 20
    },
    {
      "id": "dynamic7",
      "name": "Moving HDMI port",
      "group": "dynamic",
      "successes": 15,
      "trials": 20
    },
    {
      "id": "dynamic8",
      "name": "HDMI from a conveyor",
      "group": "dynamic",
      "successes": 2,
      "trials": 20
    },
    {
      "id": "dynamic9",
      "name": "Moving gear mount",
      "group": "dynamic",
      "successes": 16,
      "trials": 20
    },
    {
      "id": "dynamic10",
      "name": "Gear from a conveyor",
      "group": "dynamic",
      "successes": 19,
      "trials": 20
    },
    {
      "id": "precision0",
      "name": "Rubber tube holder",
      "group": "precision",
      "successes": 0,
      "trials": 15
    },
    {
      "id": "precision1",
      "name": "Key insertion",
      "group": "precision",
      "successes": 5,
      "trials": 20
    },
    {
      "id": "precision2",
      "name": "Connector alignment",
      "group": "precision",
      "successes": 8,
      "trials": 20
    },
    {
      "id": "precision3",
      "name": "Gear placement",
      "group": "precision",
      "successes": 16,
      "trials": 20
    },
    {
      "id": "precision4",
      "name": "Three-pin plug",
      "group": "precision",
      "successes": 15,
      "trials": 15
    },
    {
      "id": "precision5",
      "name": "Bulb insertion",
      "group": "precision",
      "successes": 0,
      "trials": 15
    },
    {
      "id": "recog0",
      "name": "Nut sizing",
      "group": "recog",
      "successes": 15,
      "trials": 15
    },
    {
      "id": "recog1",
      "name": "Hidden golf ball",
      "group": "recog",
      "successes": 15,
      "trials": 20
    },
    {
      "id": "recog2",
      "name": "Sawtooth token",
      "group": "recog",
      "successes": 15,
      "trials": 15
    },
    {
      "id": "recog3",
      "name": "Hidden ribbed cap",
      "group": "recog",
      "successes": 15,
      "trials": 15
    },
    {
      "id": "recog4",
      "name": "Golf ball selection",
      "group": "recog",
      "successes": 15,
      "trials": 15
    },
    {
      "id": "recog5",
      "name": "Thread counting",
      "group": "recog",
      "successes": 15,
      "trials": 15
    },
    {
      "id": "recog6",
      "name": "Wavy token",
      "group": "recog",
      "successes": 15,
      "trials": 15
    },
    {
      "id": "recog7",
      "name": "Ribbed cap selection",
      "group": "recog",
      "successes": 15,
      "trials": 15
    },
    {
      "id": "recog8",
      "name": "Peg reorientation",
      "group": "recog",
      "successes": 12,
      "trials": 20
    },
    {
      "id": "recog9",
      "name": "Hidden object retrieval",
      "group": "recog",
      "successes": 18,
      "trials": 20
    },
    {
      "id": "recog10",
      "name": "Golf ball pickup",
      "group": "recog",
      "successes": 15,
      "trials": 15
    }
  ],
  "skillUse": [
    [
      "TouchICL w/o CCC",
      0,
      1
    ],
    [
      "TouchICL w/o ARG",
      3,
      1
    ],
    [
      "Full TouchICL",
      6,
      5
    ]
  ],
  "interruption": {
    "responses": [
      "Continue chunk",
      "Interrupt chunk"
    ],
    "metrics": [
      [
        "Task success",
        "%",
        175,
        68.0,
        74.86
      ],
      [
        "Peak shift",
        "mm",
        172,
        3.37,
        1.67
      ],
      [
        "Peak rotation",
        "°",
        172,
        4.38,
        1.81
      ],
      [
        "Model calls",
        "calls",
        110,
        7.19,
        9.23
      ],
      [
        "Total tokens",
        "K",
        110,
        371.02,
        490.96
      ]
    ],
    "rotation": [
      [
        0.0,
        0.0,
        0.0
      ],
      [
        16.67,
        0.14,
        0.08
      ],
      [
        33.33,
        0.24,
        0.13
      ],
      [
        50.0,
        0.33,
        0.17
      ],
      [
        66.67,
        0.41,
        0.13
      ],
      [
        83.33,
        0.79,
        0.2
      ],
      [
        100.0,
        4.78,
        0.57
      ],
      [
        116.67,
        8.44,
        0.55
      ],
      [
        133.33,
        9.82,
        0.55
      ],
      [
        150.0,
        11.69,
        0.55
      ],
      [
        166.67,
        14.25,
        0.55
      ],
      [
        183.33,
        17.51,
        0.46
      ],
      [
        200.0,
        19.51,
        0.47
      ]
    ]
  }
};
